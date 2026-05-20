import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeader } from "@/components/ui/Section";
import { audienceCards } from "@/lib/providerPageContent";

export function AudienceCards() {
  return (
    <Section id="audience" tone="soft">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute right-[-6rem] top-10 h-72 w-72 rounded-full bg-pfp-primary-light/60 blur-3xl" />
      </div>
      <SectionHeader
        eyebrow="Who it’s for"
        title="Built for pelvic health providers who want to grow"
        subtitle="Whether you’re a solo provider, cash-pay practice, or growing clinic, Pelvic Floor Pro helps you give patients more support while increasing your visibility in the pelvic health space."
      />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {audienceCards.map((c) => (
          <Card key={c.title} tone="light" className="bg-pfp-white">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pfp-bg-soft text-pfp-primary-dark">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              <Icon name={c.icon as any} className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-serif text-xl text-pfp-text">{c.title}</h3>
            <p className="mt-3 text-pfp-muted leading-relaxed">{c.body}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
