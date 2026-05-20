import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ctaLinks, howSteps } from "@/lib/providerPageContent";

export function HowItWorksSection() {
  return (
    <Section id="how-it-works" tone="soft">
      <SectionHeader
        eyebrow="How it works"
        title="How it works"
        subtitle="A simple way to support patients and grow your presence in pelvic health."
      />
      <div className="mt-14 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-start">
        <ol className="relative space-y-5">
          <span
            aria-hidden="true"
            className="absolute left-[27px] top-6 bottom-6 w-px bg-pfp-border"
          />
          {howSteps.map((s) => (
            <li
              key={s.step}
              className="relative flex gap-5 rounded-card bg-pfp-white border border-pfp-border p-6 shadow-soft"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-pfp-primary-dark text-pfp-white font-serif text-lg">
                {s.step}
              </span>
              <div>
                <h3 className="font-serif text-xl text-pfp-text">{s.title}</h3>
                <p className="mt-2 text-pfp-muted leading-relaxed">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[36px] bg-gradient-to-br from-pfp-primary-light via-pfp-bg-cream to-pfp-accent/30 blur-2xl opacity-80"
          />
          <div className="relative rounded-[28px] bg-pfp-white border border-pfp-border p-6 md:p-8 shadow-soft">
            <p className="text-xs uppercase tracking-[0.18em] text-pfp-primary font-medium">
              Beta access
            </p>
            <h3 className="mt-3 font-serif text-2xl text-pfp-text text-balance">
              Free for providers during beta
            </h3>
            <p className="mt-3 text-pfp-muted leading-relaxed">
              Apply now to be part of the early provider network. Help shape
              the platform and gain early visibility as Pelvic Floor Pro grows.
            </p>
            <ul className="mt-5 grid gap-2.5">
              {[
                "No cost during beta",
                "Direct line to the founding team",
                "Priority placement as the directory expands",
              ].map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 text-sm text-pfp-text"
                >
                  <Icon
                    name="check-circle"
                    className="mt-0.5 h-5 w-5 text-pfp-primary"
                  />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Button href={ctaLinks.applyBeta} variant="primary" size="lg">
                Apply for Free Beta Access
                <Icon name="arrow-right" className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
