import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function PreFooterCta() {
  return (
    <section
      aria-label="Command center call to action"
      className="relative overflow-hidden bg-carbon text-concrete"
    >
      <div className="relative mx-auto max-w-[1440px]">
        {/* Background Moody Monochrome Refinery Architecture */}
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/cta-infrastructure.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-50 grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/60 to-carbon/75" />
        </div>

        {/* Architectural Grid Overlay */}
        <div className="relative z-10 grid min-h-[420px] grid-cols-1 border-t border-concrete/15 lg:grid-cols-12">
          <div className="border-b border-concrete/15 px-4 py-10 sm:px-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:py-14">
            <p className="max-w-[34ch] font-mono text-[12px] leading-[1.6] text-concrete/85">
              Operate alongside a consortium engineering layer built for
              safety, auditability, and sustained throughput — from handover day
              through multi-decade field operations.
            </p>
          </div>

          <div className="flex flex-col justify-end px-4 py-12 sm:px-8 lg:col-span-7 lg:py-16">
            <h2 className="max-w-[18ch] font-display text-[34px] leading-[1.02] font-medium tracking-[-0.02em] text-concrete uppercase sm:text-[46px]">
              OPERATE WITH AN INDUSTRIALIZED AND DIGITAL SYSTEM
            </h2>
            <div className="mt-6">
              <Link
                href="/dashboard"
                className="chamfer-btn inline-flex h-11 items-center gap-2.5 bg-vermilion px-5 font-mono text-[12px] font-medium tracking-[0.04em] text-carbon uppercase transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
              >
                <span>ACCESS COMMAND CENTER</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
