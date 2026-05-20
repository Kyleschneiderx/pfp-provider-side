import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { ctaLinks, productBullets } from "@/lib/providerPageContent";

export function ProductPreviewSection() {
  return (
    <Section tone="white">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.18em] font-medium text-pfp-primary">
            See it in action
          </p>
          <h2 className="mt-4 font-serif text-balance text-3xl md:text-4xl lg:text-[44px] leading-[1.1] text-pfp-text">
            See Pelvic Floor Pro in action
          </h2>
          <p className="mt-5 text-pfp-muted leading-relaxed text-pretty">
            Pelvic Floor Pro gives patients a guided experience they can use at
            home while helping providers extend care beyond the appointment.
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {productBullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-2.5 text-sm text-pfp-text"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pfp-primary-light text-pfp-primary-dark">
                  <Icon name="check-circle" className="h-4 w-4" />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={ctaLinks.bookDemo} variant="primary" size="lg">
              Request a Demo
            </Button>
            <Button href={ctaLinks.joinNetwork} variant="secondary" size="lg">
              Join the Provider Network
            </Button>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-8 -z-10 rounded-[40px] bg-gradient-to-tr from-pfp-bg-soft via-pfp-bg-cream to-pfp-primary-light/40 blur-2xl"
          />
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-7 rounded-card border border-pfp-border bg-pfp-white p-5 shadow-soft">
              <p className="text-[11px] uppercase tracking-[0.18em] text-pfp-muted">
                Exercise plan
              </p>
              <h3 className="mt-1 font-serif text-lg text-pfp-text">
                Foundational Pelvic Reset
              </h3>
              <div className="mt-4 space-y-3">
                {[
                  { t: "Diaphragmatic breath", d: "3 min" },
                  { t: "Pelvic floor drops", d: "4 min" },
                  { t: "Gentle hip mobility", d: "5 min" },
                ].map((row) => (
                  <div
                    key={row.t}
                    className="flex items-center justify-between rounded-xl bg-pfp-bg-soft px-3 py-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-pfp-white text-pfp-primary-dark">
                        <Icon name="play" className="h-4 w-4" />
                      </span>
                      <p className="text-sm font-medium text-pfp-text">{row.t}</p>
                    </div>
                    <span className="text-xs text-pfp-muted">{row.d}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="sm:col-span-5 rounded-card bg-pfp-primary-dark p-5 text-pfp-white shadow-soft">
              <p className="text-[11px] uppercase tracking-[0.18em] text-pfp-primary-light">
                Education
              </p>
              <h3 className="mt-1 font-serif text-lg">
                Understanding pelvic floor tension
              </h3>
              <p className="mt-3 text-sm text-pfp-primary-light/85 leading-relaxed">
                Short video lessons patients can revisit between visits.
              </p>
              <div className="mt-4 h-24 rounded-xl bg-pfp-white/10 flex items-center justify-center">
                <Icon name="play" className="h-8 w-8 text-pfp-white" />
              </div>
            </div>

            <div className="sm:col-span-12 rounded-card border border-pfp-border bg-pfp-bg-cream p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className="h-10 w-10 rounded-full bg-gradient-to-br from-pfp-primary-light to-pfp-accent/40 border border-pfp-border"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-pfp-text">
                      Provider profile
                    </p>
                    <p className="text-xs text-pfp-muted">
                      Visible in the Pelvic Floor Pro directory
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-pfp-primary-dark bg-pfp-white border border-pfp-border rounded-full px-3 py-1">
                  Accepting patients
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
