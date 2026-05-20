import type { Metadata } from "next";
import { ProviderHeader } from "@/components/providers/ProviderHeader";
import { ProviderFooter } from "@/components/providers/ProviderFooter";
import { Icon } from "@/components/ui/Icon";
import { ProviderSignupForm } from "./ProviderSignupForm";

export const metadata: Metadata = {
  title: "Join the Provider Network | Pelvic Floor Pro",
  description:
    "Apply to join the Pelvic Floor Pro provider network. Free for providers during beta.",
};

const benefits = [
  "Free for providers during beta",
  "Support patients between visits",
  "Grow visibility in a pelvic-health-specific platform",
  "Built around real pelvic health care",
];

type SearchParams = Promise<{
  utm_source?: string;
  utm_campaign?: string;
  utm_medium?: string;
  beta?: string;
}>;

export default async function JoinProviderNetworkPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  return (
    <>
      <ProviderHeader />
      <main className="bg-pfp-bg-soft">
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[820px] rounded-full bg-pfp-primary-light/70 blur-3xl" />
            <div className="absolute -right-24 top-40 h-80 w-80 rounded-full bg-pfp-accent/40 blur-3xl" />
          </div>
          <div className="container py-12 md:py-16 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14 lg:items-start">
              <div className="lg:sticky lg:top-28 max-w-md">
                <p className="inline-flex items-center gap-2 rounded-full bg-pfp-white border border-pfp-border px-3.5 py-1.5 text-xs uppercase tracking-[0.18em] font-medium text-pfp-primary-dark">
                  <span className="h-1.5 w-1.5 rounded-full bg-pfp-primary" />
                  Provider application
                </p>
                <h1 className="mt-5 font-serif text-balance text-4xl md:text-5xl lg:text-[52px] leading-[1.05] text-pfp-text">
                  Join the pelvic health{" "}
                  <span className="italic text-pfp-primary">
                    provider network
                  </span>
                </h1>
                <p className="mt-5 text-lg leading-relaxed text-pretty text-pfp-muted">
                  Tell us a little about your practice. We review every
                  application and reach out by email with next steps.
                </p>
                <ul className="mt-7 grid gap-3">
                  {benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-pfp-text leading-snug"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pfp-primary-light text-pfp-primary">
                        <Icon name="check-circle" className="h-4 w-4" />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 rounded-2xl border border-pfp-border bg-pfp-white/70 backdrop-blur-sm p-4 text-sm text-pfp-muted">
                  Questions before applying? Email{" "}
                  <a
                    href="mailto:kyle@schneidermedia.co"
                    className="font-medium text-pfp-primary-dark hover:text-pfp-primary"
                  >
                    kyle@schneidermedia.co
                  </a>
                  .
                </div>
              </div>

              <div>
                <ProviderSignupForm
                  utmSource={params.utm_source}
                  utmCampaign={params.utm_campaign}
                  utmMedium={params.utm_medium}
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <ProviderFooter />
    </>
  );
}
