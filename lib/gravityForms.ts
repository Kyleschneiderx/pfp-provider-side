/**
 * Gravity Forms REST API integration for provider signups.
 *
 * Setup steps (once):
 *   1. In WordPress → Gravity Forms, create a form with the fields below.
 *   2. Note each field's numeric ID (visible when editing the form, e.g. "input_3").
 *   3. Fill those IDs into PROVIDER_SIGNUP_FIELD_IDS below.
 *   4. In WP admin → Forms → Settings → REST API, generate a Consumer Key + Secret.
 *   5. Set env vars in Vercel:
 *        GRAVITY_FORMS_BASE_URL=https://pelvicfloorpro.com   (no trailing slash)
 *        GRAVITY_FORMS_PROVIDER_FORM_ID=12                   (numeric ID of the form)
 *        GRAVITY_FORMS_CONSUMER_KEY=ck_xxx
 *        GRAVITY_FORMS_CONSUMER_SECRET=cs_xxx
 *
 * The /entries endpoint is used so submissions land directly as entries
 * (skipping confirmations/notifications fired by the form itself). Switch to
 * /submissions if you want GF's notifications and confirmations to run.
 */

export type ProviderSignupPayload = {
  fullName: string;
  email: string;
  providerType: string;
  practiceType: string;
  state: string;
  practiceName?: string;
  website?: string;
  certifications?: string;
  yearsExperience?: string;
  betaInterest?: boolean;
  message?: string;
  utmSource?: string;
  utmCampaign?: string;
  utmMedium?: string;
};

// Field IDs verified against the live "Provider Enrollment Form" (form ID 18)
// in WordPress on 2026-05-20 via /api/gf-debug. If you ever delete and
// recreate fields in GF, the IDs will change — re-verify before relying.
export const PROVIDER_SIGNUP_FIELD_IDS = {
  fullName: 3,
  email: 5,
  providerType: 6,
  practiceType: 7,
  state: 8,
  practiceName: 9,
  website: 10,
  certifications: 11,
  yearsExperience: 12,
  betaInterest: 13,
  message: 14,
  utmSource: 16,
  utmCampaign: 17,
  utmMedium: 18,
} as const;

type FieldKey = keyof typeof PROVIDER_SIGNUP_FIELD_IDS;

function buildEntryBody(payload: ProviderSignupPayload) {
  const body: Record<string, string> = {};
  const map: Array<[FieldKey, string | undefined]> = [
    ["fullName", payload.fullName],
    ["email", payload.email],
    ["providerType", payload.providerType],
    ["practiceType", payload.practiceType],
    ["state", payload.state],
    ["practiceName", payload.practiceName],
    ["website", payload.website],
    ["certifications", payload.certifications],
    ["yearsExperience", payload.yearsExperience],
    ["betaInterest", payload.betaInterest ? "Yes" : "No"],
    ["message", payload.message],
    ["utmSource", payload.utmSource],
    ["utmCampaign", payload.utmCampaign],
    ["utmMedium", payload.utmMedium],
  ];
  for (const [key, value] of map) {
    if (value === undefined || value === null || value === "") continue;
    const fieldId = PROVIDER_SIGNUP_FIELD_IDS[key];
    body[String(fieldId)] = String(value);
  }
  return body;
}

export type GravityFormsResult =
  | { ok: true; entryId: string }
  | { ok: false; error: string; status?: number };

export async function submitProviderSignup(
  payload: ProviderSignupPayload,
): Promise<GravityFormsResult> {
  const baseUrl = process.env.GRAVITY_FORMS_BASE_URL;
  const formId = process.env.GRAVITY_FORMS_PROVIDER_FORM_ID;
  const key = process.env.GRAVITY_FORMS_CONSUMER_KEY;
  const secret = process.env.GRAVITY_FORMS_CONSUMER_SECRET;

  if (!baseUrl || !formId || !key || !secret) {
    return {
      ok: false,
      error:
        "Gravity Forms is not configured. Set GRAVITY_FORMS_BASE_URL, GRAVITY_FORMS_PROVIDER_FORM_ID, GRAVITY_FORMS_CONSUMER_KEY, GRAVITY_FORMS_CONSUMER_SECRET.",
    };
  }

  const url = `${baseUrl.replace(/\/$/, "")}/wp-json/gf/v2/entries`;
  const auth = Buffer.from(`${key}:${secret}`).toString("base64");

  const entry = {
    form_id: Number(formId),
    date_created: new Date().toISOString().replace("T", " ").slice(0, 19),
    source_url: "https://pelvic-floor-pro-providers.vercel.app/join-provider-network",
    ...buildEntryBody(payload),
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify(entry),
      cache: "no-store",
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return {
        ok: false,
        error: `Gravity Forms responded ${res.status}: ${text.slice(0, 280)}`,
        status: res.status,
      };
    }
    const json = (await res.json().catch(() => ({}))) as { id?: number | string };
    return { ok: true, entryId: String(json.id ?? "") };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Unknown network error",
    };
  }
}
