"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, RefreshCw } from "lucide-react";
import { useAssetStore } from "@/store/useAssetStore";
import { TelemetryHeader } from "@/components/TelemetryHeader";
import { NigerDeltaMap } from "@/components/NigerDeltaMap";
import { AssetIndexList } from "@/components/AssetIndexList";
import { AssetDetailsPanel } from "@/components/AssetDetailsPanel";
import { ThemeToggle } from "@/components/ThemeToggle";
import { formatTimeUtc } from "@/lib/format";

interface PartnerSession {
  partner: string;
  email: string;
}

export default function DashboardPage() {
  const router = useRouter();

  const [session, setSession] = useState<PartnerSession>({
    partner: "ND Western",
    email: "ops@ndwestern.com",
  });

  const {
    assets,
    metrics,
    selectedAssetId,
    isDrawerOpen,
    partnerFilter,
    statusFilter,
    searchQuery,
    isLoading,
    isPolling,
    error,
    loadAssets,
    selectAsset,
    closeDrawer,
    setPartnerFilter,
    setStatusFilter,
    setSearchQuery,
    resetFilters,
  } = useAssetStore();

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("csync_session");
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PartnerSession>;
        if (parsed.partner && parsed.email) {
          setSession({ partner: parsed.partner, email: parsed.email });
        }
      }
      const params = new URLSearchParams(window.location.search);
      const preselect = params.get("asset");
      if (preselect) {
        selectAsset(preselect);
      }
    } catch {
      // Keep default display session
    }
  }, [selectAsset]);

  // Initial fetch + 15s live telemetry polling via Axios
  useEffect(() => {
    void loadAssets(false);
    const intervalId = window.setInterval(() => {
      void loadAssets(true);
    }, 15000);
    return () => window.clearInterval(intervalId);
  }, [loadAssets]);

  const filteredAssets = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return assets.filter((asset) => {
      if (
        partnerFilter !== "All Partners" &&
        asset.leadPartner !== partnerFilter
      ) {
        return false;
      }
      if (statusFilter !== "All Statuses" && asset.status !== statusFilter) {
        return false;
      }
      if (query) {
        const haystack =
          `${asset.code} ${asset.name} ${asset.state} ${asset.leadPartner}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [assets, partnerFilter, statusFilter, searchQuery]);

  const selectedAsset = useMemo(
    () => assets.find((asset) => asset.id === selectedAssetId) ?? null,
    [assets, selectedAssetId]
  );

  const handleSignOut = () => {
    try {
      sessionStorage.removeItem("csync_session");
    } catch {
      // Ignore storage error
    }
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-primary">
      {/* Top Liquid Glass Telemetry Nav */}
      <header className="nav-liquid-glass sticky top-0 z-30">
        <div className="mx-auto flex h-14 max-w-[1520px] items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-hairline-strong bg-card/80">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="1.5"
                  y="1.5"
                  width="11"
                  height="11"
                  rx="2"
                  stroke="var(--ink-primary)"
                  strokeWidth="1.4"
                />
                <circle cx="7" cy="7" r="2" fill="var(--accent)" />
              </svg>
            </div>
            <span className="text-[16px] font-medium tracking-tight text-ink-primary">
              C-Sync
            </span>
            <span className="hidden text-hairline-strong sm:inline">/</span>
            <span className="hidden text-[13px] text-ink-secondary sm:inline">
              Renaissance Africa Energy
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden items-center gap-2 font-mono text-[12px] text-ink-secondary tabular-nums md:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-positive" />
              <span>
                {metrics
                  ? `Synced ${formatTimeUtc(metrics.lastSyncedAt)}`
                  : "Connecting"}
              </span>
            </div>

            <button
              type="button"
              onClick={() => void loadAssets(true)}
              disabled={isPolling || isLoading}
              aria-label="Sync telemetry now"
              className="flex h-8 items-center gap-1.5 rounded-[8px] border border-hairline bg-card/70 px-2.5 text-[12px] text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink-primary disabled:opacity-60"
            >
              <RefreshCw
                size={14}
                strokeWidth={1.5}
                className={isPolling ? "animate-spin" : undefined}
              />
              <span className="hidden sm:inline">Sync</span>
            </button>

            <ThemeToggle />

            <div className="h-4 w-px bg-hairline-strong" />

            <span className="hidden text-[13px] text-ink-secondary sm:inline">
              {session.partner}
            </span>

            <button
              type="button"
              onClick={handleSignOut}
              className="flex h-8 items-center gap-1.5 rounded-[8px] px-2.5 text-[12px] text-ink-secondary transition-colors duration-150 hover:bg-raised/70 hover:text-ink-primary"
            >
              <LogOut size={14} strokeWidth={1.5} />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Command Center Content */}
      <main className="mx-auto max-w-[1520px] space-y-6 px-6 py-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h1 className="text-[28px] leading-[1.15] font-medium tracking-[-0.02em] text-ink-primary">
              {metrics?.periodLabel ?? "November 2026"}
            </h1>
            <p className="mt-1 text-[14px] text-ink-secondary">
              Niger Delta OML transition status and daily hydrocarbon telemetry
            </p>
          </div>
          <p className="font-mono text-[12px] text-ink-muted tabular-nums">
            Select any OML node to inspect handover milestones
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-center justify-between gap-4 rounded-[12px] border border-negative/30 bg-negative/10 px-4 py-3 text-[13px] text-negative"
          >
            <span>{error}</span>
            <button
              type="button"
              onClick={() => void loadAssets(false)}
              className="rounded-[6px] border border-negative/40 px-2.5 py-1 text-[12px] font-medium hover:bg-negative/20"
            >
              Retry
            </button>
          </div>
        )}

        <TelemetryHeader metrics={metrics} isLoading={isLoading} />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <NigerDeltaMap
            assets={filteredAssets}
            allAssetsCount={assets.length}
            selectedAssetId={selectedAssetId}
            isDrawerOpen={isDrawerOpen}
            partnerFilter={partnerFilter}
            statusFilter={statusFilter}
            onPartnerFilterChange={setPartnerFilter}
            onStatusFilterChange={setStatusFilter}
            onSelectAsset={selectAsset}
            onResetFilters={resetFilters}
          />

          <div className="lg:h-[578px]">
            <AssetIndexList
              assets={filteredAssets}
              selectedAssetId={selectedAssetId}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectAsset={selectAsset}
            />
          </div>
        </div>
      </main>

      <AssetDetailsPanel
        asset={selectedAsset}
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
      />
    </div>
  );
}
