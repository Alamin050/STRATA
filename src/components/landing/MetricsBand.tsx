"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ScaleMetric {
  id: string;
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
}

const SCALE_METRICS: ScaleMetric[] = [
  {
    id: "omls",
    target: 18,
    suffix: "",
    label: "Oil Mining Leases (OMLs)",
  },
  {
    id: "bpd",
    target: 436,
    suffix: "K+",
    label: "Daily Barrels Monitored (BPD)",
  },
  {
    id: "gas",
    target: 84.1,
    decimals: 1,
    suffix: "%",
    label: "Consortium Gas Utilization",
  },
  {
    id: "partners",
    target: 5,
    suffix: "",
    label: "Unified Partner Operators",
  },
];

export function MetricsBand() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const counters = sectionRef.current.querySelectorAll<HTMLElement>(
        "[data-count-target]"
      );

      counters.forEach((el) => {
        const target = Number(el.dataset.countTarget ?? "0");
        const decimals = Number(el.dataset.countDecimals ?? "0");
        const suffix = el.dataset.countSuffix ?? "";
        const state = { value: 0 };

        gsap.to(state, {
          value: target,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
          onUpdate: () => {
            const formatted =
              decimals > 0
                ? state.value.toFixed(decimals)
                : Math.round(state.value).toString();
            el.textContent = `${formatted}${suffix}`;
          },
          onComplete: () => {
            const finalText =
              decimals > 0 ? target.toFixed(decimals) : target.toString();
            el.textContent = `${finalText}${suffix}`;
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="metrics"
      ref={sectionRef}
      aria-label="Consortium scale metrics"
      className="relative bg-carbon text-concrete"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left 2x2 Signal Vermilion Chamfered Metric Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {SCALE_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="chamfer-card flex min-h-[176px] flex-col justify-between bg-vermilion p-6"
              >
                <div
                  data-count-target={metric.target}
                  data-count-decimals={metric.decimals ?? 0}
                  data-count-suffix={metric.suffix}
                  className="font-display text-[48px] leading-none font-medium tracking-[-0.02em] text-concrete tabular-nums sm:text-[54px]"
                >
                  {metric.decimals
                    ? `${metric.target.toFixed(metric.decimals)}${metric.suffix}`
                    : `${metric.target}${metric.suffix}`}
                </div>
                <p className="mt-6 font-mono text-[12px] leading-4 font-medium text-carbon">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          {/* Right Large #D4D4D2 Concrete Statement Panel */}
          <div className="chamfer-panel flex min-h-[368px] flex-col justify-between bg-concrete-muted p-6 text-carbon sm:p-10 lg:col-span-7">
            <h2 className="max-w-[18ch] font-display text-[32px] leading-[1.04] font-medium tracking-[-0.02em] text-carbon uppercase sm:text-[42px] lg:text-[48px]">
              UPSTREAM INTELLIGENCE BACKED BY PRECISION.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-carbon/15 pt-6 sm:grid-cols-2 sm:items-end">
              <p className="font-mono text-[12px] leading-[1.6] text-carbon/85">
                STRATA enforces single-source-of-truth telemetry synchronization
                across ND Western, Aradel, First E&amp;P, Waltersmith, and
                Petrolin — unifying SPDC onshore and shallow offshore lease
                handover assurance.
              </p>
              <div className="font-mono text-[11px] leading-5 text-carbon/70 uppercase tabular-nums sm:text-right">
                <div>12 LIVE MONITORED CLUSTERS</div>
                <div>15S POLLING CADENCE</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stepped Architectural Seam into Concrete Capabilities Section */}
      <div aria-hidden="true" className="relative h-6 bg-carbon">
        <div className="chamfer-band-top-right absolute inset-0 bg-concrete" />
      </div>
    </section>
  );
}
