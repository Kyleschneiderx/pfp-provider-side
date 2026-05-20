import Link from "next/link";
import { Logo } from "./Logo";
import { footerColumns } from "@/lib/providerPageContent";

export function ProviderFooter() {
  return (
    <footer className="bg-pfp-white border-t border-pfp-border">
      <div className="container py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm text-pfp-muted leading-relaxed">
              A pelvic health provider network helping patients get support
              between visits and providers grow visibility in a specialty-focused
              platform.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerColumns.map((col) => (
              <div key={col.heading}>
                <h4 className="font-serif text-sm text-pfp-text">
                  {col.heading}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-pfp-muted hover:text-pfp-primary-dark transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-pfp-border flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-xs text-pfp-muted">
            © 2026 Pelvic Floor Pro. All rights reserved.
          </p>
          <p className="text-xs text-pfp-muted">
            Created by Sheree DiBiase PT, PRPC
          </p>
        </div>
      </div>
    </footer>
  );
}
