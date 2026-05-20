"use server";

import { z } from "zod";
import { submitProviderSignup } from "@/lib/gravityForms";
import type { SubmitState } from "./types";

const providerTypes = [
  "Pelvic PT",
  "Pelvic OT",
  "MD",
  "DO",
  "NP",
  "Midwife",
  "Other",
] as const;

const practiceTypes = [
  "Solo",
  "Cash-pay or hybrid",
  "Group practice or clinic",
] as const;

const yearsBuckets = ["<2", "2-5", "5-10", "10+"] as const;

// Helper: a string that's allowed to be empty.
const optionalString = (max: number) =>
  z
    .string()
    .max(max)
    .optional()
    .transform((v) => v ?? "");

const schema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(200),
  providerType: z.enum(providerTypes, {
    message: "Select your provider type",
  }),
  practiceType: z.enum(practiceTypes, {
    message: "Select your practice type",
  }),
  state: z.string().trim().min(2, "Please enter your state").max(80),

  practiceName: optionalString(160),
  certifications: optionalString(240),
  message: optionalString(2000),

  website: optionalString(200).refine(
    (v) =>
      !v ||
      /^https?:\/\//i.test(v) ||
      /^[a-z0-9.-]+\.[a-z]{2,}/i.test(v),
    "Enter a valid website (e.g., example.com)",
  ),

  yearsExperience: z
    .string()
    .optional()
    .transform((v) => v ?? "")
    .refine(
      (v) => v === "" || (yearsBuckets as readonly string[]).includes(v),
      "Choose a valid range",
    ),

  // Checkbox: FormData sends "on" when checked and omits the key when unchecked.
  betaInterest: z
    .string()
    .optional()
    .transform((v) => v === "on" || v === "true"),

  // Honeypot — must be empty.
  company: z.string().optional().transform((v) => v ?? ""),

  utmSource: optionalString(120),
  utmCampaign: optionalString(120),
  utmMedium: optionalString(120),
});

export async function submitProviderSignupAction(
  _prev: SubmitState,
  formData: FormData,
): Promise<SubmitState> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = schema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: NonNullable<SubmitState["fieldErrors"]> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<SubmitState["fieldErrors"]>;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    // eslint-disable-next-line no-console
    console.warn("Provider signup validation failed:", fieldErrors);
    return {
      status: "error",
      message: "Please fix the highlighted fields and try again.",
      fieldErrors,
    };
  }

  if (parsed.data.company) {
    return { status: "success" };
  }

  const result = await submitProviderSignup({
    fullName: parsed.data.fullName,
    email: parsed.data.email,
    providerType: parsed.data.providerType,
    practiceType: parsed.data.practiceType,
    state: parsed.data.state,
    practiceName: parsed.data.practiceName || undefined,
    website: parsed.data.website || undefined,
    certifications: parsed.data.certifications || undefined,
    yearsExperience: parsed.data.yearsExperience || undefined,
    betaInterest: parsed.data.betaInterest,
    message: parsed.data.message || undefined,
    utmSource: parsed.data.utmSource || undefined,
    utmCampaign: parsed.data.utmCampaign || undefined,
    utmMedium: parsed.data.utmMedium || undefined,
  });

  if (!result.ok) {
    // eslint-disable-next-line no-console
    console.error("Gravity Forms submission failed:", result.error);
    return {
      status: "error",
      message:
        "We couldn't submit your application right now. Please try again in a moment.",
    };
  }

  return { status: "success" };
}
