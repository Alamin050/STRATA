"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const vermilionRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (imageRef.current && heroRef.current) {
        gsap.to(imageRef.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (vermilionRef.current) {
        gsap.fromTo(
          vermilionRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }

      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            delay: 0.1,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      aria-label="STRATA consortium overview"
      className="relative overflow-hidden bg-[#D9D9D6] pt-16 text-carbon"
    >
      {/* Architectural 1px Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 mx-auto max-w-[1440px]"
      >
        <div className="grid h-full grid-cols-12">
          <div className="col-span-4 border-r border-carbon/12" />
          <div className="col-span-4 border-r border-carbon/12" />
          <div className="col-span-4" />
        </div>
      </div>

      {/* Upper Visual Stage + Overlapping Signal Vermilion Cutout */}
      <div className="relative mx-auto max-w-[1440px]">
        <div className="relative h-[420px] w-full overflow-hidden sm:h-[520px] lg:h-[580px]">
          <div ref={imageRef} className="absolute -top-8 right-0 bottom-0 left-0">
            <Image
              src="/images/hero-offshore.jpg"
              alt="Monochrome offshore oil and gas production platform in the Niger Delta"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center grayscale contrast-115"
              style={{ transform: "scaleX(-1)" }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#D9D9D6]/35 via-transparent to-transparent"
            />
          </div>

          {/* Right Overlapping #E64A2E Diagonal Polygon Block */}
          <div
            ref={vermilionRef}
            className="hero-vermilion-cutout relative z-30 mt-auto ml-auto flex h-[300px] w-[88%] flex-col justify-between bg-vermilion p-6 text-carbon sm:absolute sm:top-16 sm:right-0 sm:bottom-0 sm:h-auto sm:w-[48%] sm:p-8 lg:w-[37.5%]"
          >
            <div className="flex items-center justify-end gap-6 pt-2 font-mono text-[11px] font-medium tracking-[0.04em] text-carbon uppercase sm:justify-between sm:pl-[26%]">
              <span>NIGER DELTA, NG</span>
              <span className="tabular-nums">EST. 2026</span>
            </div>

            <div className="mt-auto border-t border-carbon/20 pt-4">
              <p className="max-w-[34ch] font-mono text-[12px] leading-[1.55] text-carbon sm:text-[13px]">
                Every Oil Mining Lease runs on one telemetry architecture —
                shared metering, unified handover audits, and real-time HSE
                accountability across all five consortium partners.
              </p>
            </div>
          </div>
        </div>

        {/* Lower-Left Off-White Concrete Headline Block */}
        <div
          ref={headlineRef}
          className="relative z-30 grid grid-cols-1 bg-concrete lg:grid-cols-12"
        >
          <div className="border-t border-carbon/15 px-4 pt-8 pb-6 sm:px-8 sm:pt-10 lg:col-span-8 lg:border-r lg:border-carbon/15">
            <h1 className="font-display text-[36px] leading-[0.98] font-medium tracking-[-0.025em] text-carbon uppercase sm:text-[52px] lg:text-[64px]">
              PRECISION TELEMETRY.
              <br />
              UNIFIED CONSORTIUM.
            </h1>
          </div>

          {/* Right continuation strip matching the reference orange-to-carbon seam */}
          <div className="hidden bg-vermilion lg:col-span-4 lg:block" />

          {/* Bottom Summary Bar */}
          <div className="flex flex-col justify-between gap-4 border-t border-carbon/15 px-4 py-6 sm:flex-row sm:items-end sm:px-8 lg:col-span-8 lg:border-r lg:border-carbon/15">
            <p className="max-w-[46ch] font-mono text-[12px] leading-[1.55] text-carbon/80">
              From onshore flow stations to swamp and shallow offshore
              terminals, STRATA delivers single-source-of-truth operational
              control across Renaissance Africa Energy.
            </p>
            <div className="flex items-center gap-6 font-mono text-[11px] font-medium tracking-[0.04em] text-carbon uppercase tabular-nums">
              <span>VOL</span>
              <span>01-A</span>
            </div>
          </div>

          <div className="hidden bg-vermilion lg:col-span-4 lg:flex lg:items-end lg:justify-between lg:px-8 lg:py-6">
            <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-carbon uppercase tabular-nums">
              4.40°N — 5.90°N
            </span>
            <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-carbon uppercase tabular-nums">
              5.15°E — 7.30°E
            </span>
          </div>
        </div>
      </div>

      {/* Stepped Architectural Seam into Dark Metrics Band */}
      <div aria-hidden="true" className="relative h-6 bg-concrete">
        <div className="chamfer-band-top-right absolute inset-0 bg-carbon" />
      </div>
    </section>
  );
}
