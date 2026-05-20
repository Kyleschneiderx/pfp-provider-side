// TEMPORARY DIAGNOSTIC — remove after field-ID mapping is fixed.
// Reads the configured Gravity Forms form structure and returns each
// field's ID and label so the client-side mapping in lib/gravityForms.ts
// can be aligned with reality.
//
// Guarded by a fixed token in the URL to avoid casual scraping.

import { NextResponse } from "next/server";

const ACCESS_TOKEN = "k-debug-7b3a2c91";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  if (url.searchParams.get("token") !== ACCESS_TOKEN) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  const baseUrl = process.env.GRAVITY_FORMS_BASE_URL?.replace(/\/$/, "");
  const formId = process.env.GRAVITY_FORMS_PROVIDER_FORM_ID;
  const key = process.env.GRAVITY_FORMS_CONSUMER_KEY;
  const secret = process.env.GRAVITY_FORMS_CONSUMER_SECRET;

  if (!baseUrl || !formId || !key || !secret) {
    return NextResponse.json(
      {
        ok: false,
        error: "Missing one or more GRAVITY_FORMS_* env vars",
        haveBaseUrl: Boolean(baseUrl),
        haveFormId: Boolean(formId),
        haveKey: Boolean(key),
        haveSecret: Boolean(secret),
      },
      { status: 500 },
    );
  }

  const auth = Buffer.from(`${key}:${secret}`).toString("base64");
  const gfUrl = `${baseUrl}/wp-json/gf/v2/forms/${formId}`;

  const res = await fetch(gfUrl, {
    headers: { Authorization: `Basic ${auth}` },
    cache: "no-store",
  });

  const bodyText = await res.text();
  let parsed: unknown;
  try {
    parsed = JSON.parse(bodyText);
  } catch {
    return NextResponse.json(
      {
        ok: false,
        status: res.status,
        nonJsonBody: bodyText.slice(0, 800),
      },
      { status: 502 },
    );
  }

  if (!res.ok) {
    return NextResponse.json(
      { ok: false, status: res.status, body: parsed },
      { status: 502 },
    );
  }

  const form = parsed as {
    id: number | string;
    title?: string;
    fields?: Array<{
      id: number | string;
      type?: string;
      label?: string;
      adminLabel?: string;
      inputs?: unknown;
      choices?: unknown;
    }>;
  };

  return NextResponse.json({
    ok: true,
    formId: form.id,
    title: form.title,
    fieldCount: form.fields?.length ?? 0,
    fields:
      form.fields?.map((f) => ({
        id: f.id,
        type: f.type,
        label: f.label,
        adminLabel: f.adminLabel,
        hasInputs: Array.isArray(f.inputs) && f.inputs.length > 0,
      })) ?? [],
  });
}
