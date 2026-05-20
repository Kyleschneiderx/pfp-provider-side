import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { ctaLinks, groupBenefits } from "@/lib/providerPageContent";

export function GroupPracticeSection() {
  return (
    <Section tone="white">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative order-2 lg:order-1">
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-[36px] bg-gradient-to-br from-pfp-bg-soft via-pfp-bg-cream to-pfp-primary-light/60 blur-2xl opacity-70"
          />
          <div className="relative rounded-[28px] border border-pfp-border bg-pfp-bg-soft p-6 md:p-8 shadow-soft">
            <div className="rounded-2xl bg-pfp-white border border-pfp-border p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-pfp-muted">
                Practice Dashboard · Preview
              </p>
              <h3 className="mt-2 font-serif text-xl text-pfp-text">
                Riverbend Pelvic Health
              </h3>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { k: "Providers", v: "6" },
                  { k: "Active plans", v: "48" },
                  { k: "Follow-through", v: "82%" },
                ].map((s) => (
                  <div
                    key={s.k}
                    className="rounded-xl bg-pfp-bg-cream p-3 border border-pfp-border"
                  >
                    <p className="text-[10px] uppercase tracking-wider text-pfp-muted">
                      {s.k}
                    </p>
                    <p className="font-serif text-lg text-pfp-primary-dark">
                      {s.v}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {["Postpartum", "Pelvic pain", "Incontinence"].map((tag) => (
                <div
                  key={tag}
                  className="rounded-xl bg-pfp-white border border-pfp-border px-3 py-2 text-xs font-medium text-pfp-primary-dark text-center"
                >
                  {tag}
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-pfp-primary-dark p-5 text-pfp-white">
              <p className="text-[11px] uppercase tracking-[0.18em] text-pfp-primary-light">
                Network presence
              </p>
              <p className="mt-2 font-serif text-lg">
                Listed in Pelvic Floor Pro provider directory
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 max-w-xl">
          <p className="text-xs uppercase tracking-[0.18em] font-medium text-pfp-primary">
            For group practices
          </p>
          <h2 className="mt-4 font-serif text-balance text-3xl md:text-4xl lg:text-[44px] leading-[1.1] text-pfp-text">
            Specialized support for growing pelvic health practices
          </h2>
          <p className="mt-5 text-pfp-muted leading-relaxed text-pretty">
            Pelvic Floor Pro helps practices give patients a better
            between-visit experience while building a stronger presence in the
            pelvic health market.
          </p>
          <ul className="mt-7 grid gap-3">
            {groupBenefits.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 text-pfp-text leading-snug"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pfp-primary-light text-pfp-primary-dark">
                  <Icon name="check-circle" className="h-4 w-4" />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href={ctaLinks.bookDemo} variant="primary" size="lg">
              Talk to Us About Joining the Network
              <Icon name="arrow-right" className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
