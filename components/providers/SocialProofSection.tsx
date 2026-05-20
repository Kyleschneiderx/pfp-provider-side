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

    </Section>
  );
}
