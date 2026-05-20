"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { ctaLinks, navLinks } from "@/lib/providerPageContent";

export function ProviderHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-pfp-white/85 backdrop-blur-md border-b border-pfp-border"
          : "bg-pfp-white/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="container flex h-16 items-center justify-between md:h-20">
        <Link href="/providers" aria-label="Pelvic Floor Pro home">
          <Logo />
        </Link>

        <nav
          className="hidden lg:flex items-center gap-9"
          aria-label="Primary"
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-pfp-text/85 hover:text-pfp-primary-dark transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button href={ctaLinks.bookDemo} variant="ghost" size="md">
            Book a Demo
          </Button>
          <Button href={ctaLinks.joinNetwork} variant="primary" size="md">
            Join the Provider Network
          </Button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-pfp-border bg-pfp-white text-pfp-primary-dark"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M5 5l14 14M19 5L5 19" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`lg:hidden fixed inset-x-0 top-16 z-40 bg-pfp-white border-b border-pfp-border transition-all duration-300 ${
          open
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="container py-6 flex flex-col gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-base font-medium text-pfp-text hover:bg-pfp-bg-soft"
            >
              {l.label}
            </a>
          ))}
          <div className="mt-3 flex flex-col gap-2">
            <Button
              href={ctaLinks.joinNetwork}
              variant="primary"
              size="lg"
              onClick={() => setOpen(false)}
            >
              Join the Provider Network
            </Button>
            <Button
              href={ctaLinks.bookDemo}
              variant="secondary"
              size="lg"
              onClick={() => setOpen(false)}
            >
              Book a Demo
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
