"use server";

import { z } from "zod";
import { submitProviderSignup } from "@/lib/gravityForms";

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

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name").max(120),
  email: z.string().email("Please enter a valid email"),
  providerType: z.enum(providerTypes, {
    message: "Select your provider type",
  }),
  practiceType: z.enum(practiceTypes, {
    message: "Select your practice type",
  }),
  state: z.string().min(2, "Please enter your state").max(80),
  practiceName: z.string().max(160).optional().or(z.literal("")),
  website: z
    .string()
    .max(200)
    .optional()
    .or(z.literal(""))
    .refine(
      (v) =>
        !v ||
        /^https?:\/\//.test(v) ||
        /^[a-z0-9.-]+\.[a-z]{2,}/i.test(v),
      "Enter a valid website (e.g., example.com)",
    ),
  certifications: z.string().max(240).optional().or(z.literal("")),
  yearsExperience: z
    .enum(yearsBuckets)
    .optional()
    .or(z.literal("")),
  betaInterest: z
    .union([z.literal("on"), z.literal("true"), z.literal("")])
    .optional()
    .transform((v) => v === "on" || v === "true"),
  message: z.string().max(2000).optional().or(z.literal("")),
  // Honeypot
  company: z.string().max(0).optional().or(z.literal("")),
  utmSource: z.string().max(120).optional().or(z.literal("")),
  utmCampaign: z.string().max(120).optional().or(z.literal("")),
  utmMedium: z.string().max(120).optional().or(z.literal("")),
});

export type SubmitState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof z.infer<typeof schema>, string>>;
};

export const initialSubmitState: SubmitState = { status: "idle" };

export async function submitProviderSignupAction(
  _prev: SubmitState,
  formData: FormData,
): Promise<SubmitState> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = schema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: SubmitState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof z.infer<typeof schema>;
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Please fix the highlighted fields and try again.",
      fieldErrors,
    };
  }

  // Honeypot: silently succeed without sending anything to GF.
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
    return {
      status: "error",
      message:
        "We couldn't submit your application right now. Please try again, or email kyle@schneidermedia.co.",
    };
  }

  return { status: "success" };
}
