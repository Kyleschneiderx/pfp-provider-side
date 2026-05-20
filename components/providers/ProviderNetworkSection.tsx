import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ctaLinks, networkPillars } from "@/lib/providerPageContent";

export function ProviderNetworkSection() {
  return (
    <Section id="provider-network" tone="dark">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-20 top-12 h-80 w-80 rounded-full bg-pfp-primary/40 blur-3xl" />
        <div className="absolute right-[-8rem] bottom-[-6rem] h-96 w-96 rounded-full bg-pfp-accent/15 blur-3xl" />
        <svg
          className="absolute right-10 top-10 text-pfp-accent/40"
          width="120"
          height="120"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="60"
            cy="60"
            r="58"
            stroke="currentColor"
            strokeOpacity="0.45"
          />
          <circle
            cx="60"
            cy="60"
            r="36"
            stroke="currentColor"
            strokeOpacity="0.25"
          />
        </svg>
      </div>

      <SectionHeader
        eyebrow="The network"
        title="A provider network built around pelvic health"
        subtitle="Pelvic Floor Pro is building a trusted place where patients can learn, exercise, and connect with pelvic health experts."
        tone="dark"
      />

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {networkPillars.map((p, i) => (
          <Card
            key={p.title}
            tone="translucent"
            className="flex flex-col text-pfp-white"
          >
            <span className="text-pfp-accent font-serif text-2xl">
              0{i + 1}
            </span>
            <h3 className="mt-3 font-serif text-2xl text-pfp-white">
              {p.title}
            </h3>
            <p className="mt-3 text-pfp-primary-light/90 leading-relaxed text-[15px]">
              {p.body}
            </p>
          </Card>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
        <Button href={ctaLinks.joinNetwork} variant="primary" size="lg">
          Join the Provider Network
          <Icon name="arrow-right" className="h-4 w-4" />
        </Button>
        <Button
          href={ctaLinks.bookDemo}
          variant="outline"
          size="lg"
          className="border-pfp-white/40 text-pfp-white hover:bg-pfp-white hover:text-pfp-primary-dark"
        >
          Book a Demo
        </Button>
      </div>
    </Section>
  );
}
