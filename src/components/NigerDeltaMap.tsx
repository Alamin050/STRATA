"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Compass, Minus, Plus, RotateCcw } from "lucide-react";
import type {
  ConsortiumPartner,
  OmlAsset,
  OperationalStatus,
} from "@/types/oml";
import type { PartnerFilter, StatusFilter } from "@/store/useAssetStore";
import { formatBpd, formatCoord, formatPct } from "@/lib/format";

gsap.registerPlugin(useGSAP);

interface NigerDeltaMapProps {
  assets: OmlAsset[];
  allAssetsCount: number;
  selectedAssetId: string | null;
  isDrawerOpen: boolean;
  partnerFilter: PartnerFilter;
  statusFilter: StatusFilter;
  onPartnerFilterChange: (partner: PartnerFilter) => void;
  onStatusFilterChange: (status: StatusFilter) => void;
  onSelectAsset: (assetId: string) => void;
  onResetFilters: () => void;
}

const PARTNERS: PartnerFilter[] = [
  "All Partners",
  "ND Western",
  "Aradel",
  "First E&P",
  "Waltersmith",
  "Petrolin",
];

const STATUSES: StatusFilter[] = [
  "All Statuses",
  "Operational",
  "Transitioning",
  "Audit Pending",
];

const VIEWBOX_WIDTH = 960;
const VIEWBOX_HEIGHT = 520;

const LEASE_FOOTPRINTS: Record<string, string> = {
  "oml-40": "M142,174 L198,168 L210,206 L160,224 L138,198 Z",
  "oml-43": "M154,230 L206,226 L216,268 L170,278 L148,256 Z",
  "oml-34": "M212,248 L266,246 L272,296 L218,302 L204,274 Z",
  "oml-30": "M264,214 L322,212 L328,266 L274,272 L256,244 Z",
  "oml-35": "M304,364 L364,358 L372,412 L316,418 L298,390 Z",
  "oml-28": "M390,288 L458,286 L464,344 L398,350 L384,316 Z",
  "oml-25": "M466,374 L526,372 L532,424 L476,430 L458,402 Z",
  "oml-22": "M482,248 L544,244 L550,302 L488,308 L476,276 Z",
  "oml-20": "M542,188 L606,184 L612,240 L548,244 L536,214 Z",
  "oml-23": "M534,328 L596,324 L604,382 L542,388 L528,358 Z",
  "oml-17": "M612,256 L680,254 L686,314 L618,318 L606,286 Z",
  "oml-11": "M674,334 L738,330 L744,386 L682,392 L668,364 Z",
};

function getStatusColor(status: OperationalStatus): string {
  switch (status) {
    case "Operational":
      return "var(--positive)";
    case "Transitioning":
      return "var(--accent)";
    case "Audit Pending":
      return "var(--ink-muted)";
  }
}

function getPartnerShortCode(partner: ConsortiumPartner): string {
  switch (partner) {
    case "ND Western":
      return "NDW";
    case "Aradel":
      return "ARD";
    case "First E&P":
      return "FEP";
    case "Waltersmith":
      return "WSM";
    case "Petrolin":
      return "PTL";
  }
}

export function NigerDeltaMap({
  assets,
  allAssetsCount,
  selectedAssetId,
  isDrawerOpen,
  partnerFilter,
  statusFilter,
  onPartnerFilterChange,
  onStatusFilterChange,
  onSelectAsset,
  onResetFilters,
}: NigerDeltaMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<SVGGElement | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const selectedAsset = useMemo(
    () => assets.find((a) => a.id === selectedAssetId) ?? null,
    [assets, selectedAssetId]
  );

  const hoveredAsset = useMemo(
    () => assets.find((a) => a.id === hoveredId) ?? null,
    [assets, hoveredId]
  );

  const activeInspectionAsset = hoveredAsset ?? selectedAsset;

  // GSAP camera pan/zoom onto the selected OML or manual zoom level
  useGSAP(
    () => {
      if (!cameraRef.current) return;

      const targetScale = selectedAsset
        ? Math.max(zoomLevel, 1.55)
        : zoomLevel;

      let translateX = 0;
      let translateY = 0;

      if (selectedAsset) {
        translateX =
          VIEWBOX_WIDTH / 2 - selectedAsset.coordinates.mapX * targetScale;
        translateY =
          VIEWBOX_HEIGHT / 2 - selectedAsset.coordinates.mapY * targetScale;
      } else {
        translateX = (VIEWBOX_WIDTH * (1 - targetScale)) / 2;
        translateY = (VIEWBOX_HEIGHT * (1 - targetScale)) / 2;
      }

      gsap.to(cameraRef.current, {
        x: translateX,
        y: translateY,
        scale: targetScale,
        transformOrigin: "0 0",
        duration: 0.65,
        ease: "power3.out",
        overwrite: "auto",
      });
    },
    { scope: containerRef, dependencies: [selectedAssetId, zoomLevel, selectedAsset] }
  );

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(2.4, Number((prev + 0.3).toFixed(2))));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(1, Number((prev - 0.3).toFixed(2))));
  };

  const handleResetView = () => {
    setZoomLevel(1);
    onResetFilters();
  };

  const hasActiveFilter =
    partnerFilter !== "All Partners" || statusFilter !== "All Statuses";

  return (
    <section
      ref={containerRef}
      aria-label="Niger Delta OML GIS viewport"
      className="flex flex-col overflow-hidden rounded-[16px] bg-card shadow-card"
      data-entrance="map"
    >
      {/* Map Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 pr-2 text-[13px] font-medium text-ink-primary">
            <Compass size={16} strokeWidth={1.5} className="text-ink-muted" />
            <span>Niger Delta basin</span>
          </div>

          <div className="h-4 w-px bg-hairline-strong" />

          <label className="sr-only" htmlFor="partner-filter">
            Filter by lead partner
          </label>
          <select
            id="partner-filter"
            value={partnerFilter}
            onChange={(e) =>
              onPartnerFilterChange(e.target.value as PartnerFilter)
            }
            className="h-8 rounded-[8px] border border-hairline bg-raised px-2.5 text-[12px] text-ink-primary outline-none transition-colors duration-150 focus:border-accent"
          >
            {PARTNERS.map((partner) => (
              <option key={partner} value={partner} className="bg-panel">
                {partner === "All Partners" ? "All partners" : partner}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor="status-filter">
            Filter by operational status
          </label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) =>
              onStatusFilterChange(e.target.value as StatusFilter)
            }
            className="h-8 rounded-[8px] border border-hairline bg-raised px-2.5 text-[12px] text-ink-primary outline-none transition-colors duration-150 focus:border-accent"
          >
            {STATUSES.map((status) => (
              <option key={status} value={status} className="bg-panel">
                {status === "All Statuses"
                  ? "All statuses"
                  : status === "Audit Pending"
                  ? "Audit pending"
                  : status}
              </option>
            ))}
          </select>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className="h-8 rounded-[8px] px-2.5 text-[12px] text-ink-secondary transition-colors duration-150 hover:bg-raised hover:text-ink-primary"
            >
              Clear ({assets.length}/{allAssetsCount})
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out map"
            className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-hairline bg-raised text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink-primary"
          >
            <Minus size={16} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in map"
            className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-hairline bg-raised text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink-primary"
          >
            <Plus size={16} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset map view"
            title="Reset view"
            className="flex h-8 items-center gap-1.5 rounded-[8px] border border-hairline bg-raised px-2.5 text-[12px] text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink-primary"
          >
            <RotateCcw size={14} strokeWidth={1.5} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Interactive SVG Viewport */}
      <div
        className="relative aspect-[16/9] min-h-[400px] w-full overflow-hidden lg:aspect-auto lg:h-[520px]"
        style={{ backgroundColor: "var(--map-sea)" }}
      >
        <svg
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full select-none"
          role="img"
          aria-label="Interactive map of Oil Mining Leases across the Niger Delta"
        >
          {/* Fixed Survey Coordinate Grid */}
          <g aria-hidden="true">
            {[160, 280, 400, 520, 640, 760, 880].map((x) => (
              <line
                key={`grid-v-${x}`}
                x1={x}
                y1={0}
                x2={x}
                y2={VIEWBOX_HEIGHT}
                stroke="var(--map-grid)"
                strokeWidth="1"
              />
            ))}
            {[80, 160, 240, 320, 400, 480].map((y) => (
              <line
                key={`grid-h-${y}`}
                x1={0}
                y1={y}
                x2={VIEWBOX_WIDTH}
                y2={y}
                stroke="var(--map-grid)"
                strokeWidth="1"
              />
            ))}
          </g>

          {/* Transformable GSAP Camera Group */}
          <g ref={cameraRef}>
            {/* Niger Delta Mainland extending naturally to inland edges */}
            <path
              d="M -120,-80 L 1080,-80 L 1080,404 C 960,396 840,388 764,394 C 722,398 708,388 672,388 C 632,388 594,404 548,424 C 504,442 466,456 416,456 C 368,456 328,434 292,396 C 254,356 218,322 178,284 C 138,246 106,210 68,180 C 20,148 -50,122 -120,104 Z"
              fill="var(--map-land)"
              stroke="var(--map-coast)"
              strokeWidth="1.4"
            />

            {/* Shallow Offshore Shelf Contour */}
            <path
              d="M -80,152 C 30,192 128,266 208,354 C 266,414 328,484 418,484 C 508,484 576,436 672,418 C 768,400 880,414 1060,424"
              fill="none"
              stroke="var(--map-shelf)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            {/* Major Distributary River Channels (Benin, Forcados, Nun, Bonny) */}
            <g
              fill="none"
              stroke="var(--map-river)"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* River Niger -> Nun / Forcados Split */}
              <path
                d="M 456,64 C 452,144 438,214 416,274 C 398,322 378,378 364,442"
                strokeWidth="5"
              />
              {/* Forcados / Western Delta Branch */}
              <path
                d="M 416,274 C 354,284 288,288 220,278 C 186,272 158,258 134,242"
                strokeWidth="3.5"
              />
              {/* Benin River Channel */}
              <path
                d="M 284,180 C 230,192 182,196 124,186"
                strokeWidth="3"
              />
              {/* Brass / Nembe Creek */}
              <path
                d="M 416,312 C 446,348 476,386 492,438"
                strokeWidth="2.8"
              />
              {/* Sombreiro / New Calabar / Bonny Estuary */}
              <path
                d="M 556,170 C 568,248 594,322 614,404"
                strokeWidth="3.5"
              />
              <path
                d="M 664,218 C 674,286 686,338 696,392"
                strokeWidth="3"
              />
            </g>

            {/* Export Trunkline Corridors */}
            <g
              fill="none"
              stroke="var(--map-trunkline)"
              strokeWidth="1"
              strokeDasharray="3 3"
            >
              <path d="M 174,196 L 182,252 L 238,274 L 288,244" />
              <path d="M 334,388 L 424,318 L 496,402" />
              <path d="M 574,216 L 514,278 L 566,356 L 644,286 L 706,362" />
            </g>

            {/* State Region Labels */}
            <g
              fill="var(--map-region-text)"
              fontSize="11"
              fontFamily="var(--font-mono)"
            >
              <text x="234" y="164">
                Delta
              </text>
              <text x="412" y="422">
                Bayelsa
              </text>
              <text x="614" y="346">
                Rivers
              </text>
              <text x="582" y="156">
                Imo
              </text>
              <text x="122" y="452" fill="var(--map-sea-text)">
                Bight of Benin
              </text>
              <text x="720" y="468" fill="var(--map-sea-text)">
                Bight of Bonny
              </text>
            </g>

            {/* OML Lease Polygons & Interactive Nodes */}
            {assets.map((asset) => {
              const isSelected = asset.id === selectedAssetId;
              const isHovered = asset.id === hoveredId;
              const statusColor = getStatusColor(asset.status);
              const footprint = LEASE_FOOTPRINTS[asset.id];
              const { mapX, mapY } = asset.coordinates;

              return (
                <g key={asset.id}>
                  {footprint && (
                    <path
                      d={footprint}
                      fill={
                        isSelected
                          ? "var(--map-lease-selected-fill)"
                          : isHovered
                          ? "var(--map-lease-hover-fill)"
                          : "var(--map-lease-fill)"
                      }
                      stroke={
                        isSelected
                          ? "var(--accent)"
                          : isHovered
                          ? "var(--map-lease-hover-stroke)"
                          : "var(--map-lease-stroke)"
                      }
                      strokeWidth={isSelected ? "1.25" : "0.9"}
                      className="transition-colors duration-150"
                    />
                  )}

                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={`${asset.code} ${asset.name}, ${asset.status}, ${formatBpd(
                      asset.dailyProductionBpd
                    )} bpd`}
                    onClick={() => onSelectAsset(asset.id)}
                    onMouseEnter={() => setHoveredId(asset.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectAsset(asset.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    {/* Invisible comfortable click target */}
                    <circle cx={mapX} cy={mapY} r={18} fill="transparent" />

                    {/* Survey crosshair on active selection */}
                    {isSelected && (
                      <g stroke="var(--accent)" strokeWidth="1" opacity="0.9">
                        <line x1={mapX - 18} y1={mapY} x2={mapX - 10} y2={mapY} />
                        <line x1={mapX + 10} y1={mapY} x2={mapX + 18} y2={mapY} />
                        <line x1={mapX} y1={mapY - 18} x2={mapX} y2={mapY - 10} />
                        <line x1={mapX} y1={mapY + 10} x2={mapX} y2={mapY + 18} />
                        <circle
                          cx={mapX}
                          cy={mapY}
                          r={12}
                          fill="none"
                          stroke="var(--accent)"
                          strokeWidth="1.2"
                        />
                      </g>
                    )}

                    {/* Outer marker ring */}
                    <circle
                      cx={mapX}
                      cy={mapY}
                      r={7.5}
                      fill="var(--map-node-core-bg)"
                      stroke={isSelected ? "var(--accent)" : statusColor}
                      strokeWidth={isSelected ? "1.6" : "1.2"}
                      strokeDasharray={
                        asset.status === "Audit Pending" ? "2 2" : undefined
                      }
                    />

                    {/* Inner live status core dot */}
                    <circle cx={mapX} cy={mapY} r={3} fill={statusColor} />

                    {/* Signature mono lease code tag */}
                    <g transform={`translate(${mapX + 11}, ${mapY - 8})`}>
                      <rect
                        x={0}
                        y={0}
                        width={54}
                        height={16}
                        rx={4}
                        fill={
                          isSelected
                            ? "var(--map-tag-selected-bg)"
                            : "var(--map-tag-bg)"
                        }
                        stroke={
                          isSelected
                            ? "var(--accent)"
                            : "var(--map-tag-border)"
                        }
                        strokeWidth="0.8"
                      />
                      <text
                        x={27}
                        y={11}
                        textAnchor="middle"
                        fill={
                          isSelected
                            ? "var(--map-tag-selected-text)"
                            : "var(--map-tag-text)"
                        }
                        fontSize="9.5"
                        fontFamily="var(--font-mono)"
                        fontWeight="500"
                      >
                        {asset.code}
                      </text>
                    </g>
                  </g>
                </g>
              );
            })}
          </g>

          {/* Static Axis Tick Overlays */}
          <g
            aria-hidden="true"
            fill="var(--map-axis-text)"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            <text x="164" y="18">
              5.2°E
            </text>
            <text x="404" y="18">
              6.0°E
            </text>
            <text x="644" y="18">
              6.8°E
            </text>
            <text x="12" y="164">
              5.6°N
            </text>
            <text x="12" y="324">
              5.0°N
            </text>
            <text x="12" y="484">
              4.4°N
            </text>
          </g>
        </svg>

        {/* Bottom-left Map Legend */}
        <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap items-center gap-4 rounded-[8px] bg-panel/95 px-3 py-2 text-[12px] text-ink-secondary shadow-card">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-positive" />
            <span>Operational</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span>Transitioning</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-ink-muted" />
            <span>Audit pending</span>
          </span>
        </div>

        {/* Top-right Quiet Telemetry Readout on Hover (hidden when drawer is open) */}
        {!isDrawerOpen && activeInspectionAsset && (
          <div className="pointer-events-none absolute top-3 right-3 hidden max-w-[260px] rounded-[10px] bg-panel/95 px-3.5 py-2.5 shadow-card sm:block">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[12px] font-medium text-ink-primary">
                {activeInspectionAsset.code}
              </span>
              <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                {getPartnerShortCode(activeInspectionAsset.leadPartner)} ·{" "}
                {formatCoord(activeInspectionAsset.coordinates.lat, "lat")}{" "}
                {formatCoord(activeInspectionAsset.coordinates.lon, "lon")}
              </span>
            </div>
            <p className="mt-1 truncate text-[13px] text-ink-secondary">
              {activeInspectionAsset.name}
            </p>
            <div className="mt-1.5 flex items-center justify-between font-mono text-[12px] tabular-nums">
              <span className="text-ink-primary">
                {formatBpd(activeInspectionAsset.dailyProductionBpd)} bpd
              </span>
              <span className="text-accent">
                {formatPct(activeInspectionAsset.gasUtilizationPct)} gas
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
