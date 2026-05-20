import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { ctaLinks } from "@/lib/providerPageContent";

export function FinalCTA() {
  return (
    <Section tone="dark">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-pfp-primary/40 blur-3xl" />
        <div className="absolute right-[-6rem] bottom-[-6rem] h-96 w-96 rounded-full bg-pfp-accent/20 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-pfp-white/10 border border-pfp-white/20 px-3.5 py-1.5 text-xs uppercase tracking-[0.18em] font-medium text-pfp-primary-light">
          <span className="h-1.5 w-1.5 rounded-full bg-pfp-accent" />
          Now welcoming beta providers
        </p>
        <h2 className="mt-6 font-serif text-balance text-4xl md:text-5xl lg:text-[56px] leading-[1.05] text-pfp-white">
          Join the pelvic health provider network
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-pretty text-pfp-primary-light/90">
          Help patients get better support between visits while growing your
          visibility in a platform built specifically for pelvic health.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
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
        <p className="mt-6 text-sm text-pfp-primary-light/80">
          Free for providers during beta.
        </p>
      </div>
    </Section>
  );
}
