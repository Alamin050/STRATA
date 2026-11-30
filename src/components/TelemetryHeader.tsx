"use client";

import type { ConsortiumMetrics } from "@/types/oml";
import { formatBpd, formatPct, formatSignedPct } from "@/lib/format";

interface TelemetryHeaderProps {
  metrics: ConsortiumMetrics | null;
  isLoading: boolean;
}

export function TelemetryHeader({ metrics, isLoading }: TelemetryHeaderProps) {
  if (isLoading || !metrics) {
    return (
      <section
        aria-label="Consortium telemetry summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {[0, 1, 2, 3].map((slot) => (
          <div
            key={slot}
            className="h-[112px] rounded-[12px] bg-card p-5 shadow-card"
          >
            <div className="h-3.5 w-28 rounded-[4px] bg-raised" />
            <div className="mt-3 h-7 w-36 rounded-[4px] bg-raised" />
            <div className="mt-3 h-3 w-32 rounded-[4px] bg-raised" />
          </div>
        ))}
      </section>
    );
  }

  const prodPositive = metrics.productionDeltaPct >= 0;

  return (
    <section
      aria-label="Consortium telemetry summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      data-entrance="kpi"
    >
      <div className="rounded-[12px] bg-card p-5 shadow-card">
        <p className="text-[13px] leading-5 text-ink-secondary">
          Daily production
        </p>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-[28px] leading-none font-medium tracking-[-0.02em] text-ink-primary tabular-nums">
            {formatBpd(metrics.totalDailyProductionBpd)}
          </span>
          <span className="font-mono text-[12px] text-ink-muted">bpd</span>
        </div>
        <p className="mt-2.5 font-mono text-[12px] leading-4 text-ink-muted tabular-nums">
          <span className={prodPositive ? "text-positive" : "text-negative"}>
            {formatSignedPct(metrics.productionDeltaPct)}
          </span>{" "}
          vs prior month
        </p>
      </div>

      <div className="rounded-[12px] bg-card p-5 shadow-card">
        <p className="text-[13px] leading-5 text-ink-secondary">
          Transition progress
        </p>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-[28px] leading-none font-medium tracking-[-0.02em] text-ink-primary tabular-nums">
            {metrics.overallTransitionPct}%
          </span>
          <span className="font-mono text-[12px] text-ink-muted tabular-nums">
            {metrics.activeAssetCount} of {metrics.totalAssetCount} operational
          </span>
        </div>
        <p className="mt-2.5 font-mono text-[12px] leading-4 text-ink-muted tabular-nums">
          <span className="text-positive">
            {formatSignedPct(metrics.transitionDeltaPct)}
          </span>{" "}
          vs prior month
        </p>
      </div>

      <div className="rounded-[12px] bg-card p-5 shadow-card">
        <p className="text-[13px] leading-5 text-ink-secondary">
          HSE incident-free
        </p>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-[28px] leading-none font-medium tracking-[-0.02em] text-ink-primary tabular-nums">
            {metrics.consortiumHseIncidentFreeDays}
          </span>
          <span className="font-mono text-[12px] text-ink-muted">days</span>
        </div>
        <p className="mt-2.5 flex items-center gap-1.5 font-mono text-[12px] leading-4 text-ink-muted">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-positive" />
          <span>Consortium continuous streak</span>
        </p>
      </div>

      <div className="rounded-[12px] bg-card p-5 shadow-card">
        <p className="text-[13px] leading-5 text-ink-secondary">
          Gas utilization
        </p>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-[28px] leading-none font-medium tracking-[-0.02em] text-accent tabular-nums">
            {formatPct(metrics.avgGasUtilizationPct)}
          </span>
          <span className="font-mono text-[12px] text-ink-muted">avg</span>
        </div>
        <p className="mt-2.5 font-mono text-[12px] leading-4 text-ink-muted tabular-nums">
          <span className="text-positive">
            {formatSignedPct(metrics.gasUtilizationDeltaPct)}
          </span>{" "}
          vs prior month
        </p>
      </div>
    </section>
  );
}
