import { Icon } from "@/components/ui/Icon";
import { trustStrip } from "@/lib/providerPageContent";

export function TrustStrip() {
  return (
    <section
      aria-label="What Pelvic Floor Pro is built for"
      className="relative bg-pfp-bg-soft border-y border-pfp-border"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-0"
      >
        <div className="absolute left-1/2 top-1/2 h-40 w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pfp-white/60 blur-3xl" />
      </div>
      <div className="container relative py-12 md:py-16">
        <p className="text-center text-[11px] uppercase tracking-[0.22em] font-medium text-pfp-primary">
          What providers can count on
        </p>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:gap-x-8">
          {trustStrip.map((t) => (
            <div
              key={t.text}
              className="flex flex-col items-center text-center md:items-start md:text-left"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pfp-white border border-pfp-border text-pfp-primary shadow-soft">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                <Icon name={t.icon as any} className="h-6 w-6" />
              </span>
              <p className="mt-4 font-serif text-lg leading-snug text-pfp-text text-balance">
                {t.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
