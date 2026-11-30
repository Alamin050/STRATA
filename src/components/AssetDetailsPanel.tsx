"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  CheckCircle2,
  Circle,
  Clock,
  MapPin,
  X,
} from "lucide-react";
import type { MilestoneStatus, OmlAsset, OperationalStatus } from "@/types/oml";
import {
  formatBpd,
  formatCoord,
  formatPct,
  formatSignedPct,
} from "@/lib/format";

gsap.registerPlugin(useGSAP);

interface AssetDetailsPanelProps {
  asset: OmlAsset | null;
  isOpen: boolean;
  onClose: () => void;
}

function getStatusTextClass(status: OperationalStatus): string {
  switch (status) {
    case "Operational":
      return "text-positive border-positive/30 bg-positive/10";
    case "Transitioning":
      return "text-accent border-accent/30 bg-accent/10";
    case "Audit Pending":
      return "text-ink-secondary border-hairline-strong bg-raised";
  }
}

function MilestoneIcon({ status }: { status: MilestoneStatus }) {
  if (status === "Completed") {
    return (
      <CheckCircle2
        size={16}
        strokeWidth={1.5}
        className="shrink-0 text-positive"
      />
    );
  }
  if (status === "In Progress") {
    return (
      <Clock size={16} strokeWidth={1.5} className="shrink-0 text-accent" />
    );
  }
  return (
    <Circle size={16} strokeWidth={1.5} className="shrink-0 text-ink-muted" />
  );
}

export function AssetDetailsPanel({
  asset,
  isOpen,
  onClose,
}: AssetDetailsPanelProps) {
  const drawerRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const prevProductionRef = useRef<number>(0);
  const [displayProduction, setDisplayProduction] = useState<number>(0);

  // Close drawer on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // GSAP Drawer slide-in / slide-out
  useGSAP(
    () => {
      if (!drawerRef.current || !backdropRef.current) return;

      if (isOpen && asset) {
        gsap.to(backdropRef.current, {
          autoAlpha: 1,
          duration: 0.2,
          ease: "power2.out",
          overwrite: "auto",
        });
        gsap.fromTo(
          drawerRef.current,
          { x: 360, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.28,
            ease: "power3.out",
            overwrite: "auto",
          }
        );
      } else {
        gsap.to(backdropRef.current, {
          autoAlpha: 0,
          duration: 0.2,
          ease: "power2.in",
          overwrite: "auto",
        });
        gsap.to(drawerRef.current, {
          x: 440,
          autoAlpha: 0,
          duration: 0.28,
          ease: "power3.in",
          overwrite: "auto",
        });
      }
    },
    { dependencies: [isOpen, asset?.id] }
  );

  // GSAP numeric count-up on Daily Production (BPD)
  useGSAP(
    () => {
      if (!asset || !isOpen) return;

      const counter = { value: prevProductionRef.current };
      const targetValue = asset.dailyProductionBpd;

      gsap.to(counter, {
        value: targetValue,
        duration: 0.6,
        ease: "power3.out",
        overwrite: "auto",
        onUpdate: () => {
          setDisplayProduction(Math.round(counter.value));
        },
        onComplete: () => {
          prevProductionRef.current = targetValue;
          setDisplayProduction(targetValue);
        },
      });
    },
    { dependencies: [asset?.id, asset?.dailyProductionBpd, isOpen] }
  );

  return (
    <>
      <div
        ref={backdropRef}
        onClick={onClose}
        aria-hidden="true"
        className="invisible fixed inset-0 z-40 bg-black/40 opacity-0"
      />

      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label={asset ? `${asset.code} telemetry details` : "Asset details"}
        className="invisible fixed top-0 right-0 z-50 flex h-full w-full max-w-[440px] flex-col border-l border-hairline bg-panel opacity-0 shadow-[-8px_0_28px_rgba(0,0,0,0.18)]"
      >
        {asset ? (
          <>
            {/* Drawer Header */}
            <div className="flex items-start justify-between gap-4 border-b border-hairline p-6">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[14px] font-medium text-ink-primary tabular-nums">
                    {asset.code}
                  </span>
                  <span
                    className={`inline-flex items-center border px-2 py-0.5 font-mono text-[11px] ${getStatusTextClass(
                      asset.status
                    )}`}
                  >
                    {asset.status}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-[20px] leading-6 font-medium tracking-[-0.01em] text-ink-primary uppercase">
                  {asset.name}
                </h2>
                <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ink-muted tabular-nums">
                  <MapPin size={14} strokeWidth={1.5} />
                  <span>
                    {asset.state} · {asset.terrain} ·{" "}
                    {formatCoord(asset.coordinates.lat, "lat")}{" "}
                    {formatCoord(asset.coordinates.lon, "lon")}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close asset details"
                className="flex h-8 w-8 shrink-0 items-center justify-center border border-hairline bg-card text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink-primary"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 space-y-5 overflow-y-auto p-6">
              {/* Key Telemetry Grid */}
              <section aria-label="Asset telemetry metrics">
                <div className="chamfer-card border border-hairline bg-card p-4">
                  <p className="font-mono text-[11px] text-ink-secondary">
                    Daily production
                  </p>
                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-[32px] leading-none font-medium tracking-[-0.02em] text-ink-primary tabular-nums">
                        {formatBpd(displayProduction)}
                      </span>
                      <span className="font-mono text-[12px] text-ink-muted">
                        bpd
                      </span>
                    </div>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        asset.productionDeltaPct >= 0
                          ? "text-positive"
                          : "text-negative"
                      }`}
                    >
                      {formatSignedPct(asset.productionDeltaPct)} vs prior month
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="chamfer-card border border-hairline bg-card p-4">
                    <p className="font-mono text-[11px] text-ink-secondary">
                      Gas utilization
                    </p>
                    <p className="mt-1.5 font-display text-[24px] leading-none font-medium text-accent tabular-nums">
                      {formatPct(asset.gasUtilizationPct)}
                    </p>
                    <div className="mt-3 h-1.5 w-full overflow-hidden bg-raised">
                      <div
                        className="h-full bg-accent transition-[width] duration-300"
                        style={{ width: `${asset.gasUtilizationPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="chamfer-card border border-hairline bg-card p-4">
                    <p className="font-mono text-[11px] text-ink-secondary">
                      HSE incident-free
                    </p>
                    <div className="mt-1.5 flex items-baseline gap-1.5">
                      <span className="font-display text-[24px] leading-none font-medium text-ink-primary tabular-nums">
                        {asset.hseIncidentFreeDays}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">
                        days
                      </span>
                    </div>
                    <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-positive">
                      <span className="h-1.5 w-1.5 bg-positive" />
                      <span>Zero LTI recorded</span>
                    </p>
                  </div>
                </div>
              </section>

              {/* Consortium Ownership & Infrastructure */}
              <section
                aria-label="Lease metadata"
                className="chamfer-card border border-hairline bg-card p-4"
              >
                <h3 className="font-display text-[14px] font-medium text-ink-primary uppercase">
                  Consortium assignment
                </h3>
                <dl className="mt-3 grid grid-cols-2 gap-y-3 text-[13px]">
                  <div>
                    <dt className="font-mono text-[11px] text-ink-muted">Lead partner</dt>
                    <dd className="mt-0.5 font-medium text-ink-primary">
                      {asset.leadPartner}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] text-ink-muted">Lease area</dt>
                    <dd className="mt-0.5 font-mono text-ink-primary tabular-nums">
                      {asset.areaSqKm} km²
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] text-ink-muted">Producing wells</dt>
                    <dd className="mt-0.5 font-mono text-ink-primary tabular-nums">
                      {asset.producingWells}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] text-ink-muted">Handover progress</dt>
                    <dd className="mt-0.5 font-mono text-ink-primary tabular-nums">
                      {asset.transitionProgressPct}%
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 border-t border-hairline pt-3">
                  <p className="font-mono text-[11px] text-ink-muted">Flow stations</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {asset.flowStations.map((station) => (
                      <li
                        key={station}
                        className="border border-hairline bg-raised px-2 py-1 font-mono text-[11px] text-ink-secondary"
                      >
                        {station}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 4-Stage Handover Milestone Tracker */}
              <section
                aria-label="Handover milestone tracker"
                className="chamfer-card border border-hairline bg-card p-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[14px] font-medium text-ink-primary uppercase">
                    Handover milestones
                  </h3>
                  <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                    {
                      asset.milestones.filter((m) => m.status === "Completed")
                        .length
                    }
                    /{asset.milestones.length} complete
                  </span>
                </div>

                <ol className="mt-4 space-y-2.5">
                  {asset.milestones.map((milestone, idx) => (
                    <li
                      key={milestone.stage}
                      className="flex items-start gap-3 border border-hairline bg-raised/50 p-3"
                    >
                      <div className="mt-0.5">
                        <MilestoneIcon status={milestone.status} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-medium text-ink-primary">
                            {idx + 1}. {milestone.stage}
                          </span>
                          <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                            {milestone.completedDate ?? milestone.status}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[12px] text-ink-secondary">
                          {milestone.owner}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </>
        ) : null}
      </aside>
    </>
  );
}
