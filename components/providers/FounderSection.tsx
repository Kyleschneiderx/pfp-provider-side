import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";

export function FounderSection() {
  return (
    <Section tone="cream">
      <div className="grid gap-14 lg:gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-br from-pfp-primary-light via-pfp-bg-soft to-pfp-accent/70 blur-2xl"
          />
          <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden border border-pfp-border shadow-card">
            {/* Editorial illustrated portrait — designed placeholder until real photo is added at /public/founder.jpg */}
            <div className="absolute inset-0 bg-gradient-to-br from-pfp-primary-light via-pfp-bg-cream to-pfp-accent" />
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 400 500"
              fill="none"
              aria-hidden="true"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#736ced" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#17183b" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient id="headGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d7c7e2" />
                  <stop offset="100%" stopColor="#9f9fed" />
                </linearGradient>
                <radialGradient id="haloGrad" cx="50%" cy="35%" r="40%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="200" cy="190" r="180" fill="url(#haloGrad)" />
              <path
                d="M70 500 C 70 380, 130 320, 200 320 C 270 320, 330 380, 330 500 Z"
                fill="url(#bodyGrad)"
              />
              <circle cx="200" cy="210" r="78" fill="url(#headGrad)" />
              <path
                d="M148 210 C 148 158, 165 130, 200 130 C 235 130, 252 158, 252 210"
                fill="#17183b"
                opacity="0.55"
              />
              <circle cx="200" cy="285" r="14" fill="#17183b" opacity="0.4" />
            </svg>
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-pfp-primary-dark/60 to-transparent" />
            <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-pfp-white/85 backdrop-blur-sm border border-pfp-border px-3 py-1 text-[10px] uppercase tracking-[0.18em] font-medium text-pfp-primary-dark">
              <span className="h-1.5 w-1.5 rounded-full bg-pfp-primary" />
              Founder
            </div>
          </div>
          <div className="relative mt-[-28px] mx-5 rounded-2xl bg-pfp-white border border-pfp-border p-5 shadow-card">
            <p className="font-serif text-xl text-pfp-text">
              Sheree DiBiase
            </p>
            <p className="text-sm text-pfp-muted">PT, PRPC</p>
            <p className="mt-2 text-xs text-pfp-primary font-medium">
              Founder of Pelvic Floor Pro
            </p>
          </div>
        </div>

        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.18em] font-medium text-pfp-primary">
            Founder
          </p>
          <h2 className="mt-4 font-serif text-balance text-3xl md:text-4xl lg:text-[44px] leading-[1.1] text-pfp-text">
            Created by a pelvic floor expert
          </h2>
          <p className="mt-5 text-pfp-text/85 leading-relaxed text-pretty text-[17px]">
            Pelvic Floor Pro was created by{" "}
            <span className="font-medium">Sheree DiBiase PT, PRPC</span> to make
            pelvic floor support more accessible and easier to continue outside
            the clinic. With 35+ years of experience in pelvic health, the
            mission is to help more people get support while giving providers
            better tools to guide care.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { k: "35+", v: "Years of pelvic health expertise" },
              { k: "PRPC", v: "Pelvic Rehabilitation Practitioner Certified" },
              { k: "PT", v: "Licensed physical therapist" },
            ].map((s) => (
              <div
                key={s.k}
                className="rounded-2xl bg-pfp-white border border-pfp-border p-4"
              >
                <p className="font-serif text-2xl text-pfp-primary">{s.k}</p>
                <p className="mt-1 text-xs text-pfp-muted leading-snug">
                  {s.v}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex items-start gap-3 rounded-2xl bg-pfp-white/70 border border-pfp-border p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pfp-primary-light text-pfp-primary">
              <Icon name="check-circle" className="h-5 w-5" />
            </span>
            <p className="text-sm text-pfp-muted leading-snug">
              Built around evidence-informed pelvic floor care from a
              practicing clinician — not a generic wellness app.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
