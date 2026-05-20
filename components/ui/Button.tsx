import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-pill font-medium tracking-tight transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-pfp-primary focus-visible:ring-offset-pfp-white disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "bg-pfp-primary text-pfp-white hover:bg-pfp-primary-soft shadow-cta hover:shadow-[0_18px_40px_-12px_rgba(115,108,237,0.55)] hover:-translate-y-0.5",
  secondary:
    "bg-pfp-white text-pfp-primary-dark border border-pfp-border hover:border-pfp-primary hover:text-pfp-primary hover:-translate-y-0.5",
  outline:
    "border border-pfp-primary-dark text-pfp-primary-dark hover:bg-pfp-primary hover:border-pfp-primary hover:text-pfp-white",
  ghost: "text-pfp-primary-dark hover:bg-pfp-primary-light/60",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-[15px]",
};

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  href,
  onClick,
  type,
  ...rest
}: ButtonProps) {
  const cn = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    const isHash = href.startsWith("#");
    const isExternal = href.startsWith("http");
    if (isHash || isExternal) {
      return (
        <a
          href={href}
          className={cn}
          onClick={onClick}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cn} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cn} onClick={onClick} type={type} {...rest}>
      {children}
    </button>
  );
}
