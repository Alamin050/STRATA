"use client";

import { Search } from "lucide-react";
import type { OmlAsset, OperationalStatus } from "@/types/oml";
import { formatBpd } from "@/lib/format";

interface AssetIndexListProps {
  assets: OmlAsset[];
  selectedAssetId: string | null;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectAsset: (assetId: string) => void;
}

function getStatusDotClass(status: OperationalStatus): string {
  switch (status) {
    case "Operational":
      return "bg-positive";
    case "Transitioning":
      return "bg-accent";
    case "Audit Pending":
      return "bg-ink-muted";
  }
}

export function AssetIndexList({
  assets,
  selectedAssetId,
  searchQuery,
  onSearchChange,
  onSelectAsset,
}: AssetIndexListProps) {
  return (
    <aside
      aria-label="OML lease directory"
      className="flex h-full flex-col rounded-[16px] bg-card shadow-card"
      data-entrance="directory"
    >
      <div className="border-b border-hairline p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[14px] font-medium text-ink-primary">
            Lease directory
          </h2>
          <span className="font-mono text-[12px] text-ink-muted tabular-nums">
            {assets.length} leases
          </span>
        </div>

        <div className="relative mt-3">
          <Search
            size={16}
            strokeWidth={1.5}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search"
            aria-label="Search OML leases"
            className="h-9 w-full rounded-[8px] border border-hairline bg-raised pr-3 pl-9 text-[13px] text-ink-primary placeholder:text-ink-muted outline-none transition-colors duration-150 focus:border-accent"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {assets.length === 0 ? (
          <div className="px-3 py-8 text-center text-[13px] text-ink-muted">
            No leases match the active filter
          </div>
        ) : (
          <ul className="space-y-1">
            {assets.map((asset) => {
              const isSelected = asset.id === selectedAssetId;
              return (
                <li key={asset.id}>
                  <button
                    type="button"
                    onClick={() => onSelectAsset(asset.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-left transition-colors duration-150 ${
                      isSelected
                        ? "border border-hairline-strong bg-raised shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                        : "border border-transparent hover:bg-raised/60"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${getStatusDotClass(
                            asset.status
                          )}`}
                        />
                        <span className="font-mono text-[12px] font-medium text-ink-primary tabular-nums">
                          {asset.code}
                        </span>
                        <span className="truncate text-[12px] text-ink-muted">
                          {asset.leadPartner}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate pl-3.5 text-[13px] text-ink-secondary">
                        {asset.name}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <div className="font-mono text-[12px] font-medium text-ink-primary tabular-nums">
                        {formatBpd(asset.dailyProductionBpd)}
                      </div>
                      <div className="font-mono text-[11px] text-ink-muted">
                        bpd
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}
