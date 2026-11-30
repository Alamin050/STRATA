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
import { StrataLogo } from "@/components/StrataLogo";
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
      const raw =
        sessionStorage.getItem("strata_session") ??
        sessionStorage.getItem("csync_session");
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
      sessionStorage.removeItem("strata_session");
      sessionStorage.removeItem("csync_session");
    } catch {
      // Ignore storage error
    }
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-primary">
      {/* Top Industrial Grid Telemetry Nav */}
      <header className="industrial-topbar sticky top-0 z-30">
        <div className="mx-auto flex h-14 max-w-[1520px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <StrataLogo variant="default" size="sm" href="/" />
            <span className="hidden text-hairline-strong sm:inline">/</span>
            <span className="hidden font-mono text-[12px] text-ink-secondary sm:inline">
              Renaissance Africa Energy
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 font-mono text-[11px] text-ink-secondary tabular-nums md:flex">
              <span className="h-1.5 w-1.5 bg-positive" />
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
              className="flex h-8 items-center gap-1.5 border border-hairline bg-card px-2.5 font-mono text-[11px] text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink-primary disabled:opacity-60"
            >
              <RefreshCw
                size={14}
                strokeWidth={1.5}
                className={isPolling ? "animate-spin" : undefined}
              />
              <span className="hidden sm:inline">SYNC</span>
            </button>

            <ThemeToggle />

            <div className="h-4 w-px bg-hairline-strong" />

            <span className="hidden font-mono text-[11px] text-ink-secondary sm:inline">
              {session.partner}
            </span>

            <button
              type="button"
              onClick={handleSignOut}
              className="flex h-8 items-center gap-1.5 border border-transparent px-2.5 font-mono text-[11px] text-ink-secondary transition-colors duration-150 hover:border-hairline hover:bg-raised hover:text-ink-primary"
            >
              <LogOut size={14} strokeWidth={1.5} />
              <span>SIGN OUT</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Command Center Content */}
      <main className="mx-auto max-w-[1520px] space-y-6 px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-hairline pb-4">
          <div>
            <div className="mb-1 font-mono text-[11px] text-accent tabular-nums">
              STRATA COMMAND CENTER {"//"} NIGER DELTA
            </div>
            <h1 className="font-display text-[28px] leading-[1.1] font-medium tracking-[-0.02em] text-ink-primary uppercase sm:text-[32px]">
              {metrics?.periodLabel ?? "November 2026"}
            </h1>
            <p className="mt-1 font-mono text-[12px] text-ink-secondary">
              Niger Delta OML transition status and daily hydrocarbon telemetry
            </p>
          </div>
          <p className="font-mono text-[11px] text-ink-muted tabular-nums">
            Select any OML node to inspect handover milestones
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-center justify-between gap-4 border border-negative/40 bg-negative/10 px-4 py-3 font-mono text-[12px] text-negative"
          >
            <span>{error}</span>
            <button
              type="button"
              onClick={() => void loadAssets(false)}
              className="border border-negative/40 px-2.5 py-1 text-[11px] font-medium hover:bg-negative/20"
            >
              RETRY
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
