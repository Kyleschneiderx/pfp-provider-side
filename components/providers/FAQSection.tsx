import { Accordion } from "@/components/ui/Accordion";
import { Section, SectionHeader } from "@/components/ui/Section";
import { faqGroup, faqIndividual } from "@/lib/providerPageContent";

export function FAQSection() {
  return (
    <Section id="faq" tone="soft">
      <SectionHeader
        eyebrow="FAQ"
        title="Provider questions, answered"
        subtitle="Common questions from individual providers and group practices exploring the Pelvic Floor Pro provider network."
      />
      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="font-serif text-xl text-pfp-text mb-4">
            Individual providers
          </h3>
          <Accordion items={faqIndividual} />
        </div>
        <div>
          <h3 className="font-serif text-xl text-pfp-text mb-4">
            Group practices
          </h3>
          <Accordion items={faqGroup} />
        </div>
      </div>
    </Section>
  );
}
