"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ctaLinks } from "@/lib/providerPageContent";
import {
  initialSubmitState,
  submitProviderSignupAction,
  type SubmitState,
} from "./actions";

const providerTypes = [
  "Pelvic PT",
  "Pelvic OT",
  "MD",
  "DO",
  "NP",
  "Midwife",
  "Other",
];

const practiceTypes = [
  { value: "Solo", label: "Solo practice" },
  { value: "Cash-pay or hybrid", label: "Cash-pay or hybrid" },
  { value: "Group practice or clinic", label: "Group practice or clinic" },
];

const yearsBuckets = [
  { value: "<2", label: "Less than 2 years" },
  { value: "2-5", label: "2–5 years" },
  { value: "5-10", label: "5–10 years" },
  { value: "10+", label: "10+ years" },
];

export function ProviderSignupForm({
  utmSource,
  utmCampaign,
  utmMedium,
}: {
  utmSource?: string;
  utmCampaign?: string;
  utmMedium?: string;
}) {
  const [state, formAction, pending] = useActionState<SubmitState, FormData>(
    submitProviderSignupAction,
    initialSubmitState,
  );

  if (state.status === "success") {
    return (
      <div className="rounded-card border border-pfp-border bg-pfp-white p-8 md:p-10 shadow-card text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-pfp-primary-light text-pfp-primary">
          <Icon name="check-circle" className="h-7 w-7" />
        </span>
        <h2 className="mt-5 font-serif text-3xl text-pfp-text">
          Thanks — your application is in.
        </h2>
        <p className="mt-3 text-pfp-muted leading-relaxed max-w-md mx-auto">
          We'll review your details and reach out by email with next steps and
          beta access information. In the meantime, you can book a call with
          our team.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button href={ctaLinks.bookDemo} variant="primary" size="lg">
            Book a Demo
          </Button>
          <Link
            href="/providers"
            className="text-sm font-medium text-pfp-primary-dark hover:text-pfp-primary"
          >
            Back to providers home →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      noValidate
      className="rounded-card border border-pfp-border bg-pfp-white p-6 md:p-10 shadow-card"
    >
      {/* Honeypot */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      {utmSource && <input type="hidden" name="utmSource" value={utmSource} />}
      {utmCampaign && (
        <input type="hidden" name="utmCampaign" value={utmCampaign} />
      )}
      {utmMedium && <input type="hidden" name="utmMedium" value={utmMedium} />}

      {state.status === "error" && state.message && (
        <div
          role="alert"
          className="mb-6 rounded-2xl border border-pfp-accent-dark/40 bg-pfp-accent/30 px-4 py-3 text-sm text-pfp-text"
        >
          {state.message}
        </div>
      )}

      <FormSection title="About you">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Full name"
            name="fullName"
            required
            error={state.fieldErrors?.fullName}
          >
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              className={inputCls}
            />
          </Field>
          <Field
            label="Work email"
            name="email"
            required
            error={state.fieldErrors?.email}
          >
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className={inputCls}
            />
          </Field>
        </div>
      </FormSection>

      <FormSection title="Your practice">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Provider type"
            name="providerType"
            required
            error={state.fieldErrors?.providerType}
          >
            <select
              id="providerType"
              name="providerType"
              required
              defaultValue=""
              className={selectCls}
            >
              <option value="" disabled>
                Select…
              </option>
              {providerTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>

          <Field
            label="State"
            name="state"
            required
            hint="Where you primarily practice"
            error={state.fieldErrors?.state}
          >
            <input
              id="state"
              name="state"
              type="text"
              required
              autoComplete="address-level1"
              className={inputCls}
            />
          </Field>

          <Field
            label="Practice name"
            name="practiceName"
            error={state.fieldErrors?.practiceName}
          >
            <input
              id="practiceName"
              name="practiceName"
              type="text"
              autoComplete="organization"
              className={inputCls}
            />
          </Field>

          <Field
            label="Practice website"
            name="website"
            hint="Optional, but helpful for verification"
            error={state.fieldErrors?.website}
          >
            <input
              id="website"
              name="website"
              type="text"
              inputMode="url"
              autoComplete="url"
              placeholder="example.com"
              className={inputCls}
            />
          </Field>
        </div>

        <div className="mt-6">
          <Field
            label="Practice type"
            name="practiceType"
            required
            error={state.fieldErrors?.practiceType}
          >
            <div className="grid gap-2 sm:grid-cols-3">
              {practiceTypes.map((opt) => (
                <label
                  key={opt.value}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl border border-pfp-border bg-pfp-bg-soft/40 px-4 py-3 text-sm transition-colors hover:border-pfp-primary has-[input:checked]:border-pfp-primary has-[input:checked]:bg-pfp-primary-light/60"
                >
                  <input
                    type="radio"
                    name="practiceType"
                    value={opt.value}
                    required
                    className="h-4 w-4 accent-pfp-primary"
                  />
                  <span className="text-pfp-text leading-snug">
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>
          </Field>
        </div>
      </FormSection>

      <FormSection title="Optional details">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Pelvic health certifications"
            name="certifications"
            hint="e.g., PRPC, Herman & Wallace"
            error={state.fieldErrors?.certifications}
          >
            <input
              id="certifications"
              name="certifications"
              type="text"
              className={inputCls}
            />
          </Field>

          <Field
            label="Years in pelvic health"
            name="yearsExperience"
            error={state.fieldErrors?.yearsExperience}
          >
            <select
              id="yearsExperience"
              name="yearsExperience"
              defaultValue=""
              className={selectCls}
            >
              <option value="">Select…</option>
              {yearsBuckets.map((y) => (
                <option key={y.value} value={y.value}>
                  {y.label}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="mt-6">
          <Field
            label="Anything else?"
            name="message"
            error={state.fieldErrors?.message}
          >
            <textarea
              id="message"
              name="message"
              rows={4}
              className={`${inputCls} resize-y min-h-[112px]`}
              placeholder="Questions, scheduling notes, or anything you'd like us to know."
            />
          </Field>
        </div>

        <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border border-pfp-border bg-pfp-bg-soft/40 px-4 py-3 text-sm transition-colors hover:border-pfp-primary has-[input:checked]:border-pfp-primary has-[input:checked]:bg-pfp-primary-light/60">
          <input
            type="checkbox"
            name="betaInterest"
            defaultChecked
            className="mt-0.5 h-4 w-4 accent-pfp-primary"
          />
          <span className="text-pfp-text leading-snug">
            I'm interested in free beta access while the provider network is
            being built.
          </span>
        </label>
      </FormSection>

      <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-pfp-muted">
          By submitting you agree to be contacted by the Pelvic Floor Pro team
          about your application.
        </p>
        <Button type="submit" variant="primary" size="lg" aria-label="Submit application">
          {pending ? "Submitting…" : "Submit application"}
          {!pending && <Icon name="arrow-right" className="h-4 w-4" />}
        </Button>
      </div>
    </form>
  );
}

function FormSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-2 first:mt-0 [&:not(:first-child)]:mt-8 [&:not(:first-child)]:border-t [&:not(:first-child)]:border-pfp-border [&:not(:first-child)]:pt-8">
      <p className="text-[11px] uppercase tracking-[0.18em] font-medium text-pfp-primary mb-5">
        {title}
      </p>
      {children}
    </div>
  );
}

function Field({
  label,
  name,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="flex items-center justify-between text-sm font-medium text-pfp-text"
      >
        <span>
          {label}
          {required && <span className="text-pfp-primary"> *</span>}
        </span>
        {hint && !error && (
          <span className="text-xs text-pfp-muted font-normal">{hint}</span>
        )}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p className="mt-1.5 text-xs text-pfp-accent-dark font-medium">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-pfp-border bg-pfp-white px-4 py-2.5 text-[15px] text-pfp-text placeholder:text-pfp-muted/70 transition-colors focus:border-pfp-primary focus:outline-none focus:ring-2 focus:ring-pfp-primary/25";

const selectCls = `${inputCls} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 12 12%22 fill=%22none%22><path d=%22M3 4.5L6 7.5L9 4.5%22 stroke=%22%235e5a7a%22 stroke-width=%221.4%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/></svg>')] bg-no-repeat bg-[right_1rem_center] pr-10`;
