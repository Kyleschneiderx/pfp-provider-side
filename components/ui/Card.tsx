import type { ReactNode } from "react";

type Tone = "light" | "cream" | "soft" | "outline" | "translucent";

const tones: Record<Tone, string> = {
  light: "bg-pfp-white border border-pfp-border",
  cream: "bg-pfp-bg-cream border border-pfp-border",
  soft: "bg-pfp-bg-soft border border-transparent",
  outline: "bg-transparent border border-pfp-border",
  translucent:
    "bg-white/[0.06] border border-white/15 backdrop-blur-sm text-pfp-white",
};

export function Card({
  children,
  tone = "light",
  className = "",
  hover = true,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={`group relative rounded-card p-6 md:p-7 transition-all duration-300 ease-out ${
        tones[tone]
      } ${
        hover
          ? "hover:-translate-y-1 hover:shadow-card"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
