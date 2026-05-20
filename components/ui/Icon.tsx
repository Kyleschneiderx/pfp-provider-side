import type { ReactElement, SVGProps } from "react";

type IconName =
  | "leaf"
  | "shield"
  | "spark"
  | "network"
  | "user"
  | "wallet"
  | "team"
  | "support"
  | "play"
  | "check"
  | "book"
  | "growth"
  | "arrow-right"
  | "check-circle";

const paths: Record<IconName, ReactElement> = {
  leaf: (
    <path d="M20 4C12 4 6 8 5 14c-.6 3.5 1 7 4 8 0-5 3-9 8-11M5 22c1-6 5-10 11-12" />
  ),
  shield: (
    <path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z" />
  ),
  spark: (
    <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
  ),
  network: (
    <>
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="5" cy="18" r="2.2" />
      <circle cx="19" cy="18" r="2.2" />
      <path d="M12 7.2L6.5 16M12 7.2L17.5 16M7 18h10" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-4.5 4.5-7 8-7s7 2.5 8 7" />
    </>
  ),
  wallet: (
    <>
      <path d="M3 7h15a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
      <path d="M3 7l13-3v3" />
      <circle cx="17" cy="13.5" r="1.2" />
    </>
  ),
  team: (
    <>
      <circle cx="8" cy="9" r="3" />
      <circle cx="17" cy="10" r="2.5" />
      <path d="M2.5 20c.8-3.4 3-5.5 5.5-5.5s4.7 2.1 5.5 5.5M14.5 20c.5-2.5 2-4 3.5-4s3 1.5 3.5 4" />
    </>
  ),
  support: (
    <>
      <rect x="3" y="5" width="18" height="13" rx="2.5" />
      <path d="M8 18l-1 3 4-3M9 10h6M9 13h4" />
    </>
  ),
  play: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 8.5l6 3.5-6 3.5v-7z" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.5 2.5L16 9.5" />
    </>
  ),
  book: (
    <>
      <path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z" />
      <path d="M4 19a2 2 0 012-2h13" />
    </>
  ),
  growth: (
    <>
      <path d="M4 19l5-5 4 4 7-9" />
      <path d="M14 9h6v6" />
    </>
  ),
  "arrow-right": <path d="M5 12h14M13 6l6 6-6 6" />,
  "check-circle": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.5 2.5L16 9.5" />
    </>
  ),
};

export function Icon({
  name,
  className = "",
  ...props
}: { name: IconName; className?: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
