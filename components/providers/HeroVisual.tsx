import { Icon } from "@/components/ui/Icon";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10"
      >
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-pfp-primary-light/80 blur-3xl" />
        <div className="absolute -bottom-8 -left-6 h-72 w-72 rounded-full bg-pfp-accent/50 blur-3xl" />
        <svg
          viewBox="0 0 400 400"
          className="absolute -right-10 -top-10 h-40 w-40 text-pfp-primary/15"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="200" cy="200" r="180" stroke="currentColor" />
          <circle cx="200" cy="200" r="120" stroke="currentColor" />
        </svg>
      </div>

      <div className="relative">
        {/* Phone mockup — scaled up */}
        <div className="relative mx-auto w-[280px] sm:w-[300px] md:w-[330px] lg:w-[360px] rounded-[44px] bg-pfp-primary-dark p-3 shadow-card ring-1 ring-black/5">
          <div className="rounded-[36px] bg-pfp-white overflow-hidden">
            <div className="px-6 pt-7 pb-3">
              <p className="text-[11px] uppercase tracking-[0.22em] text-pfp-muted">
                Today
              </p>
              <h3 className="font-serif text-[24px] leading-tight mt-1 text-pfp-text">
                Your guided plan
              </h3>
            </div>

            <div className="mx-4 rounded-2xl bg-pfp-bg-soft p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-pfp-primary text-pfp-white">
                  <Icon name="play" className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-pfp-text">
                    Guided Exercise Plan
                  </p>
                  <p className="text-xs text-pfp-muted">12 min · Day 4</p>
                </div>
              </div>
              <div className="mt-4 h-1.5 w-full rounded-full bg-pfp-border overflow-hidden">
                <div className="h-full w-3/5 rounded-full bg-pfp-primary" />
              </div>
            </div>

            <div className="mx-4 mt-3 rounded-2xl border border-pfp-border p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-pfp-accent text-pfp-primary-dark">
                  <Icon name="book" className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-pfp-text">
                    Pelvic Health Education
                  </p>
                  <p className="text-xs text-pfp-muted">Why breath matters</p>
                </div>
              </div>
            </div>

            <div className="mx-4 mt-3 mb-6 rounded-2xl bg-pfp-primary-dark p-4 text-pfp-white">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-pfp-white/15">
                  <Icon name="support" className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium">Daily Support</p>
                  <p className="text-xs text-pfp-primary-light/85">
                    A 2-minute check-in
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Provider card — hidden on smallest screens to avoid overlap */}
        <div className="hidden sm:block absolute right-0 sm:-right-4 md:-right-8 top-16 w-[230px] md:w-[260px] lg:w-[270px] rounded-2xl bg-pfp-white p-4 shadow-card border border-pfp-border animate-fade-up">
          <div className="flex items-center gap-3">
            <div
              className="h-12 w-12 rounded-full bg-gradient-to-br from-pfp-primary-light to-pfp-accent/60 border border-pfp-border"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-pfp-text">
                Dr. Lane Carter, DPT
              </p>
              <p className="text-xs text-pfp-muted">Pelvic Health · Boston</p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-pfp-bg-soft text-pfp-primary-dark">
              Postpartum
            </span>
            <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-pfp-bg-soft text-pfp-primary-dark">
              Incontinence
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-pfp-primary font-medium">
            <span className="h-2 w-2 rounded-full bg-pfp-primary" />
            Accepting new patients
          </div>
        </div>
      </div>
    </div>
  );
}
