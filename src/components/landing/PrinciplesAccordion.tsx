"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";

interface PrincipleItem {
  number: string;
  title: string;
  summary: string;
}

const PRINCIPLES: PrincipleItem[] = [
  {
    number: "01",
    title: "ZERO-INCIDENT HSE FIRST",
    summary:
      "Unwavering commitment to workplace safety, process containment, and continuous zero-LTI accountability across every flow station and offshore deck.",
  },
  {
    number: "02",
    title: "DATA INTEGRITY & AUDITABILITY",
    summary:
      "Every daily production read, gas utilization ratio, and wellhead gauge is timestamped and reconciled across all five consortium partners.",
  },
  {
    number: "03",
    title: "RAPID HANDOVER EXECUTION",
    summary:
      "Structured four-stage transition gates — Legal Transfer, Staff Integration, Technical Audit, and Full Operational Control — tracked live per OML.",
  },
  {
    number: "04",
    title: "INDIGENOUS ENERGY LEADERSHIP",
    summary:
      "Building long-horizon Nigerian technical capacity across Delta, Bayelsa, Rivers, and Imo upstream infrastructure.",
  },
];

export function PrinciplesAccordion() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="principles"
      aria-label="Operating principles"
      className="border-b border-[#D1D1CE] bg-concrete text-carbon"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="border-b border-[#D1D1CE] px-4 py-12 sm:px-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:py-16">
            <h2 className="max-w-[15ch] font-display text-[32px] leading-[1.04] font-medium tracking-[-0.02em] text-carbon uppercase sm:text-[40px]">
              EVERY ASSET GUIDED BY PROVEN PRINCIPLES.
            </h2>
          </div>

          <div className="divide-y divide-[#D1D1CE] lg:col-span-7">
            {PRINCIPLES.map((item, idx) => {
              const isOpen = idx === activeIndex;
              return (
                <div key={item.number} className="px-4 py-6 sm:px-8">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[12px] font-medium text-carbon/55 tabular-nums">
                        {item.number}.
                      </span>
                      <span className="font-display text-[20px] leading-6 font-medium tracking-[-0.01em] text-carbon uppercase sm:text-[22px]">
                        {item.title}
                      </span>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#D1D1CE] text-carbon transition-colors duration-150 hover:border-carbon">
                      {isOpen ? (
                        <Minus size={16} strokeWidth={1.5} />
                      ) : (
                        <Plus size={16} strokeWidth={1.5} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-4 grid grid-cols-1 gap-6 pt-2 sm:grid-cols-12 sm:items-end animate-enter">
                      <p className="font-mono text-[12px] leading-[1.6] text-carbon/75 sm:col-span-7">
                        {item.summary}
                      </p>
                      <div className="chamfer-card relative aspect-[4/3] overflow-hidden bg-carbon sm:col-span-5">
                        <Image
                          src="/images/principle-engineer.jpg"
                          alt="Field safety engineer inspecting offshore infrastructure"
                          fill
                          sizes="(max-width: 640px) 100vw, 240px"
                          className="object-cover grayscale contrast-115"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
