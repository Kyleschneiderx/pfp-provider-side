import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeader } from "@/components/ui/Section";
import { features } from "@/lib/providerPageContent";

export function FeatureGrid() {
  return (
    <Section id="features" tone="white">
      <SectionHeader
        eyebrow="What providers get"
        title="Everything you need to support patients and grow your reach"
        subtitle="Pelvic Floor Pro helps providers extend care outside the treatment room while building visibility in a pelvic-health-specific network."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <Card
            key={f.title}
            tone="light"
            className="flex flex-col"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pfp-bg-soft text-pfp-primary ring-1 ring-pfp-primary/15 transition-colors group-hover:bg-pfp-primary group-hover:text-pfp-white group-hover:ring-pfp-primary">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              <Icon name={f.icon as any} className="h-5 w-5" />
            </span>
            <h3 className="mt-5 font-serif text-xl text-pfp-text">
              {f.title}
            </h3>
            <p className="mt-3 text-pfp-muted leading-relaxed text-[15px]">
              {f.body}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
