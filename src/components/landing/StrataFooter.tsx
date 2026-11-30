import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StrataLogo } from "@/components/StrataLogo";

const FOOTER_LINKS = [
  { label: "CAPABILITIES", href: "#capabilities" },
  { label: "OML NETWORK", href: "#infrastructure" },
  { label: "GOVERNANCE", href: "#principles" },
  { label: "CONSORTIUM", href: "#metrics" },
  { label: "PARTNER PORTAL", href: "/login" },
];

export function StrataFooter() {
  return (
    <footer className="relative bg-carbon text-carbon">
      {/* Stepped Top Seam into Signal Vermilion */}
      <div aria-hidden="true" className="relative h-6 bg-carbon">
        <div className="chamfer-footer-top absolute inset-0 bg-vermilion" />
      </div>

      <div className="bg-vermilion">
        <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-8 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Mission Copy + Portal CTA + Oversized Monogram */}
            <div className="flex flex-col justify-between gap-12 lg:col-span-5">
              <div>
                <p className="max-w-[32ch] font-mono text-[12px] leading-[1.6] font-medium text-carbon">
                  Unified upstream telemetry and transition governance for
                  Renaissance Africa Energy across the Niger Delta.
                </p>
                <div className="mt-5">
                  <Link
                    href="/login"
                    className="chamfer-btn inline-flex h-10 items-center gap-2 bg-carbon px-4 font-mono text-[11px] font-medium tracking-[0.04em] text-concrete uppercase transition-opacity duration-150 hover:opacity-90"
                  >
                    <span>PARTNER PORTAL</span>
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </Link>
                </div>
              </div>

              <div className="pt-4">
                <StrataLogo
                  variant="monogram"
                  size="xl"
                  showGlyph={false}
                />
              </div>
            </div>

            {/* Right Column: Stacked Hairline Navigation */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <nav aria-label="Footer navigation">
                <ul className="divide-y divide-carbon/20 border-t border-b border-carbon/20">
                  {FOOTER_LINKS.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="flex items-center justify-between py-3.5 font-display text-[15px] font-medium tracking-[0.01em] text-carbon uppercase transition-opacity duration-150 hover:opacity-70"
                      >
                        <span>{item.label}</span>
                        <ArrowRight size={14} strokeWidth={1.5} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] font-medium text-carbon/85 tabular-nums">
                <span>
                  © 2026 STRATA {"//"} RENAISSANCE AFRICA ENERGY CONSORTIUM
                </span>
                <div className="flex items-center gap-6">
                  <Link href="/dashboard" className="hover:underline">
                    COMMAND CENTER
                  </Link>
                  <Link href="/login" className="hover:underline">
                    PARTNER ACCESS
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
