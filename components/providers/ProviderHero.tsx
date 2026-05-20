import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ctaLinks, heroBullets } from "@/lib/providerPageContent";
import { HeroVisual } from "./HeroVisual";

export function ProviderHero() {
  return (
    <section className="relative overflow-hidden bg-pfp-white bg-grain">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[520px] w-[820px] rounded-full bg-pfp-bg-soft/70 blur-3xl" />
      </div>
      <div className="container relative grid items-center gap-12 lg:gap-16 py-12 md:py-20 lg:py-24 lg:grid-cols-[1.05fr_1fr]">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-pfp-bg-soft px-3.5 py-1.5 text-xs uppercase tracking-[0.18em] font-medium text-pfp-primary-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-pfp-primary" />
            For Pelvic Health Providers
          </p>

          <h1 className="mt-5 font-serif text-balance text-4xl md:text-5xl lg:text-[58px] leading-[1.04] text-pfp-text">
            Grow your pelvic health practice with{" "}
            <span className="italic text-pfp-primary">Pelvic Floor Pro</span>
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-pretty text-pfp-muted">
            Join a provider network built to help pelvic PTs and OTs support
            patients between visits, increase visibility, and connect with
            people looking for trusted pelvic health guidance.
          </p>

          <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
            {heroBullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-2.5 text-sm text-pfp-text"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pfp-primary-light text-pfp-primary-dark">
                  <Icon name="check-circle" className="h-4 w-4" />
                </span>
                <span className="leading-snug">{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={ctaLinks.joinNetwork} variant="primary" size="lg">
              Join the Provider Network
              <Icon name="arrow-right" className="h-4 w-4" />
            </Button>
            <Button href={ctaLinks.howItWorks} variant="secondary" size="lg">
              See How It Works
            </Button>
          </div>

          <p className="mt-7 text-sm text-pfp-muted max-w-md">
            Created by{" "}
            <span className="font-medium text-pfp-text">
              Sheree DiBiase PT, PRPC
            </span>{" "}
            and built around real pelvic health care.
          </p>
        </div>

        <div className="relative">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
