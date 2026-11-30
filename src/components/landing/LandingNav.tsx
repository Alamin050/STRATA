"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { StrataLogo } from "@/components/StrataLogo";

const DRAWER_LINKS = [
  { index: "01", label: "CAPABILITIES", href: "#capabilities" },
  { index: "02", label: "CONSORTIUM SCALE", href: "#metrics" },
  { index: "03", label: "OPERATING PRINCIPLES", href: "#principles" },
  { index: "04", label: "OML NETWORK", href: "#infrastructure" },
  { index: "05", label: "PARTNER PORTAL", href: "/login" },
  { index: "06", label: "COMMAND CENTER", href: "/dashboard" },
];

export function LandingNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="absolute top-0 right-0 left-0 z-40 border-b border-carbon/15">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8">
          <StrataLogo variant="vermilion" size="lg" href="/" />

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/dashboard"
              className="hidden h-9 items-center gap-2 border border-carbon/20 bg-concrete/90 px-3.5 font-mono text-[11px] font-medium tracking-[0.04em] text-carbon uppercase transition-colors duration-150 hover:bg-concrete sm:inline-flex"
            >
              <span>COMMAND CENTER</span>
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="chamfer-btn inline-flex h-9 items-center gap-2.5 bg-vermilion px-4 font-mono text-[11px] font-medium tracking-[0.04em] text-carbon uppercase transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
            >
              <span>MENU</span>
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span className="block h-[1.5px] w-4 bg-carbon" />
                <span className="block h-[1.5px] w-4 bg-carbon" />
              </span>
            </button>

            <Link
              href="/login"
              className="chamfer-btn inline-flex h-9 items-center gap-2 bg-concrete px-4 font-mono text-[11px] font-medium tracking-[0.04em] text-carbon uppercase transition-colors duration-150 hover:bg-white active:scale-[0.98]"
            >
              <span>PARTNER LOGIN</span>
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </header>

      {/* Full-Screen Industrial Navigation Drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="STRATA navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-carbon text-concrete survey-grid-bg"
        >
          <div className="border-b border-concrete/15">
            <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8">
              <StrataLogo variant="vermilion" size="lg" href="/" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="chamfer-btn inline-flex h-9 items-center gap-2 border border-concrete/20 bg-carbon-card px-4 font-mono text-[11px] tracking-[0.04em] text-concrete uppercase transition-colors duration-150 hover:border-vermilion hover:text-vermilion"
              >
                <span>CLOSE</span>
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <nav
            aria-label="Primary drawer navigation"
            className="mx-auto w-full max-w-[1440px] flex-1 overflow-y-auto px-4 py-10 sm:px-8"
          >
            <ul className="divide-y divide-concrete/15 border-y border-concrete/15">
              {DRAWER_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between py-5 transition-colors duration-150 hover:text-vermilion sm:py-6"
                  >
                    <div className="flex items-baseline gap-6">
                      <span className="font-mono text-[12px] text-concrete/50 tabular-nums">
                        {item.index}
                      </span>
                      <span className="font-display text-[28px] leading-none font-medium tracking-[-0.02em] uppercase sm:text-[42px]">
                        {item.label}
                      </span>
                    </div>
                    <ArrowRight
                      size={20}
                      strokeWidth={1.5}
                      className="text-concrete/60 transition-transform duration-150 group-hover:translate-x-1 group-hover:text-vermilion"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-concrete/15">
            <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-4 font-mono text-[12px] text-concrete/60 sm:px-8">
              <span>RENAISSANCE AFRICA ENERGY CONSORTIUM</span>
              <span className="tabular-nums">NIGER DELTA // 4.40°N–5.90°N</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
