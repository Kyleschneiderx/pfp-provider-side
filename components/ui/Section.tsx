import type { ReactNode } from "react";

type Tone = "white" | "cream" | "soft" | "dark";

const tones: Record<Tone, string> = {
  white: "bg-pfp-white text-pfp-text",
  cream: "bg-pfp-bg-cream text-pfp-text",
  soft: "bg-pfp-bg-soft text-pfp-text",
  dark: "bg-pfp-primary-dark text-pfp-white",
};

export function Section({
  id,
  tone = "white",
  children,
  className = "",
  containerClassName = "",
}: {
  id?: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden ${tones[tone]} ${className}`}
    >
      <div
        className={`relative container py-14 md:py-24 lg:py-28 ${containerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
}) {
  const alignment =
    align === "center" ? "text-center mx-auto" : "text-left mx-0";
  const subtitleColor =
    tone === "dark" ? "text-pfp-primary-light/85" : "text-pfp-muted";
  const eyebrowColor =
    tone === "dark" ? "text-pfp-accent" : "text-pfp-primary";
  const titleColor = tone === "dark" ? "text-pfp-white" : "text-pfp-text";
  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow && (
        <p
          className={`text-xs uppercase tracking-[0.18em] font-medium mb-4 ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-balance text-3xl md:text-4xl lg:text-[44px] leading-[1.1] ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base md:text-lg leading-relaxed text-pretty ${subtitleColor}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
