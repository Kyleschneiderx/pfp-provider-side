import { Card } from "@/components/ui/Card";
import { Section, SectionHeader } from "@/components/ui/Section";
import { interestCards } from "@/lib/providerPageContent";

export function SocialProofSection() {
  return (
    <Section tone="cream">
      <SectionHeader
        eyebrow="Why this matters"
        title="Why providers are joining the network"
        subtitle="Pelvic health providers are looking for better ways to support patients between visits and grow visibility in a trusted, specialty-focused platform."
      />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {interestCards.map((c, i) => (
          <Card key={c.title} tone="light" className="bg-pfp-white">
            <span className="text-pfp-primary font-serif text-2xl">
              0{i + 1}
            </span>
            <h3 className="mt-3 font-serif text-xl text-pfp-text">{c.title}</h3>
            <p className="mt-3 text-pfp-muted leading-relaxed text-[15px]">
              {c.body}
            </p>
          </Card>
        ))}
      </div>

      <div className="mt-14 rounded-card border border-dashed border-pfp-border bg-pfp-white/60 p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-pfp-primary font-medium">
              Editor placeholder
            </p>
            <h3 className="mt-1 font-serif text-2xl text-pfp-text">
              Provider testimonials coming soon
            </h3>
          </div>
          <p className="text-sm text-pfp-muted max-w-sm">
            Replace these cards with approved quotes once provider testimonials
            are collected.
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-2xl border border-dashed border-pfp-border bg-pfp-bg-soft/50 p-5 text-sm text-pfp-muted"
            >
              <p className="text-[11px] uppercase tracking-[0.18em] text-pfp-primary">
                Quote slot {i}
              </p>
              <p className="mt-3 font-serif italic text-pfp-text/70">
                “Add approved provider quote here.”
              </p>
              <p className="mt-4 text-xs">Provider Name · Practice</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
