"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface CapabilityItem {
  code: string;
  title: string;
  description: string;
  featured?: boolean;
  glyph: "telemetry" | "sync" | "gas" | "hse";
}

const CAPABILITIES: CapabilityItem[] = [
  {
    code: "001",
    title: "REAL-TIME OML TELEMETRY",
    description:
      "Continuous wellhead, flow station, and export trunkline metering across Delta, Bayelsa, Rivers, and Imo clusters.",
    featured: true,
    glyph: "telemetry",
  },
  {
    code: "002",
    title: "CONSORTIUM SYNCHRONIZATION",
    description:
      "Shared operational workspace aligning ND Western, Aradel, First E&P, Waltersmith, and Petrolin around verified lease data.",
    glyph: "sync",
  },
  {
    code: "003",
    title: "GAS UTILIZATION & ESG",
    description:
      "Flare-reduction tracking, gas processing plant throughput, and monthly sustainability reporting per lease.",
    glyph: "gas",
  },
  {
    code: "004",
    title: "HSE & INTEGRITY AUDITS",
    description:
      "Continuous incident-free streak telemetry and four-stage technical handover milestone verification.",
    glyph: "hse",
  },
];

function CapabilityVector({ glyph }: { glyph: CapabilityItem["glyph"] }) {
  switch (glyph) {
    case "telemetry":
      return (
        <svg
          width="112"
          height="112"
          viewBox="0 0 112 112"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="42" cy="42" r="18" stroke="#F4F4F2" strokeWidth="1.1" />
          <circle cx="70" cy="42" r="18" stroke="#F4F4F2" strokeWidth="1.1" />
          <circle cx="42" cy="70" r="18" stroke="#F4F4F2" strokeWidth="1.1" />
          <circle cx="70" cy="70" r="18" stroke="#F4F4F2" strokeWidth="1.1" />
          <circle cx="56" cy="56" r="6" stroke="#F4F4F2" strokeWidth="1.1" />
        </svg>
      );
    case "sync":
      return (
        <svg
          width="112"
          height="112"
          viewBox="0 0 112 112"
          fill="none"
          aria-hidden="true"
        >
          <rect x="20" y="20" width="28" height="28" stroke="#F4F4F2" strokeWidth="1.1" />
          <rect x="64" y="20" width="28" height="28" stroke="#F4F4F2" strokeWidth="1.1" />
          <rect x="20" y="64" width="28" height="28" stroke="#F4F4F2" strokeWidth="1.1" />
          <rect x="64" y="64" width="28" height="28" stroke="#F4F4F2" strokeWidth="1.1" />
          <rect x="34" y="34" width="44" height="44" stroke="#F4F4F2" strokeWidth="1.1" />
          <rect x="46" y="46" width="20" height="20" stroke="#F4F4F2" strokeWidth="1.1" />
        </svg>
      );
    case "gas":
      return (
        <svg
          width="112"
          height="112"
          viewBox="0 0 112 112"
          fill="none"
          aria-hidden="true"
        >
          <rect x="24" y="48" width="16" height="44" stroke="#F4F4F2" strokeWidth="1.1" />
          <rect x="40" y="26" width="16" height="66" stroke="#F4F4F2" strokeWidth="1.1" />
          <rect x="56" y="18" width="16" height="74" stroke="#F4F4F2" strokeWidth="1.1" />
          <rect x="72" y="40" width="16" height="52" stroke="#F4F4F2" strokeWidth="1.1" />
          <line x1="16" y1="92" x2="96" y2="92" stroke="#F4F4F2" strokeWidth="1.1" />
        </svg>
      );
    case "hse":
      return (
        <svg
          width="112"
          height="112"
          viewBox="0 0 112 112"
          fill="none"
          aria-hidden="true"
        >
          <line x1="56" y1="18" x2="56" y2="94" stroke="#F4F4F2" strokeWidth="1.1" />
          <line x1="18" y1="56" x2="94" y2="56" stroke="#F4F4F2" strokeWidth="1.1" />
          {[30, 38, 46, 66, 74, 82].map((pos) => (
            <g key={pos}>
              <line x1={pos} y1="52" x2={pos} y2="60" stroke="#F4F4F2" strokeWidth="1" />
              <line x1="52" y1={pos} x2="60" y2={pos} stroke="#F4F4F2" strokeWidth="1" />
            </g>
          ))}
          <circle cx="34" cy="34" r="5" stroke="#F4F4F2" strokeWidth="1.1" />
          <circle cx="78" cy="34" r="5" stroke="#F4F4F2" strokeWidth="1.1" />
          <circle cx="34" cy="78" r="5" stroke="#F4F4F2" strokeWidth="1.1" />
          <circle cx="78" cy="78" r="5" stroke="#F4F4F2" strokeWidth="1.1" />
        </svg>
      );
  }
}

export function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const cards = sectionRef.current.querySelectorAll("[data-capability-card]");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      aria-label="Core telemetry capabilities"
      className="border-b border-[#D1D1CE] bg-concrete text-carbon"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Sticky Architectural Column */}
          <div className="flex flex-col justify-between border-b border-[#D1D1CE] px-4 py-12 sm:px-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:py-16">
            <div className="lg:sticky lg:top-24">
              <h2 className="max-w-[16ch] font-display text-[32px] leading-[1.04] font-medium tracking-[-0.02em] text-carbon uppercase sm:text-[40px]">
                BUILT TO SUPPORT EVERY STAGE OF ASSET TRANSITION.
              </h2>
              <p className="mt-6 max-w-[38ch] font-mono text-[12px] leading-[1.6] text-carbon/75">
                End-to-end consortium visibility from initial legal and
                technical handover audits through sustained Niger Delta field
                production.
              </p>
            </div>
          </div>

          {/* Right 2x2 Chamfered Capabilities Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-7">
            {CAPABILITIES.map((cap, idx) => (
              <article
                key={cap.code}
                data-capability-card
                className={`flex flex-col justify-between border-[#D1D1CE] p-4 sm:p-6 ${
                  idx % 2 === 0 ? "sm:border-r" : ""
                } ${idx < 2 ? "border-b" : ""}`}
              >
                <div
                  className={`relative flex min-h-[290px] flex-col justify-between p-6 ${
                    cap.featured
                      ? "bg-vermilion text-concrete"
                      : "bg-carbon-card text-concrete"
                  }`}
                >
                  {/* Subtle 1px Architectural Crosshair Grid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 border border-concrete/10"
                  />

                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <h3 className="max-w-[16ch] font-display text-[20px] leading-[1.1] font-medium tracking-[-0.01em] uppercase">
                      {cap.title}
                    </h3>
                    <span className="font-mono text-[11px] text-concrete/70 tabular-nums">
                      {cap.code}
                    </span>
                  </div>

                  <div className="relative z-10 my-6 flex items-center justify-center">
                    <CapabilityVector glyph={cap.glyph} />
                  </div>
                </div>

                {/* Bottom Dark Chamfered Caption Footer */}
                <div className="chamfer-card mt-2 bg-carbon p-4 text-concrete">
                  <div className="mb-1.5 font-mono text-[11px] font-medium tracking-[0.04em] text-vermilion tabular-nums">
                    {cap.code} {"//"} {cap.title}
                  </div>
                  <p className="font-mono text-[12px] leading-[1.5] text-concrete/80">
                    {cap.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
