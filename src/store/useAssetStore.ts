import { create } from "zustand";
import type {
  ConsortiumMetrics,
  ConsortiumPartner,
  OmlAsset,
  OperationalStatus,
} from "@/types/oml";
import { fetchConsortiumAssets } from "@/services/assetService";

export type PartnerFilter = "All Partners" | ConsortiumPartner;
export type StatusFilter = "All Statuses" | OperationalStatus;

interface AssetStoreState {
  assets: OmlAsset[];
  metrics: ConsortiumMetrics | null;
  selectedAssetId: string | null;
  isDrawerOpen: boolean;
  partnerFilter: PartnerFilter;
  statusFilter: StatusFilter;
  searchQuery: string;
  isLoading: boolean;
  isPolling: boolean;
  error: string | null;

  loadAssets: (simulateTick?: boolean) => Promise<void>;
  selectAsset: (assetId: string) => void;
  closeDrawer: () => void;
  setPartnerFilter: (partner: PartnerFilter) => void;
  setStatusFilter: (status: StatusFilter) => void;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;
}

export const useAssetStore = create<AssetStoreState>((set, get) => ({
  assets: [],
  metrics: null,
  selectedAssetId: null,
  isDrawerOpen: false,
  partnerFilter: "All Partners",
  statusFilter: "All Statuses",
  searchQuery: "",
  isLoading: false,
  isPolling: false,
  error: null,

  loadAssets: async (simulateTick = false) => {
    const hasInitialData = get().assets.length > 0;
    set(
      hasInitialData
        ? { isPolling: true, error: null }
        : { isLoading: true, error: null }
    );

    try {
      const data = await fetchConsortiumAssets(simulateTick);
      set({
        assets: data.assets,
        metrics: data.metrics,
        isLoading: false,
        isPolling: false,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to load consortium telemetry";
      set({
        error: message,
        isLoading: false,
        isPolling: false,
      });
    }
  },

  selectAsset: (assetId: string) => {
    set({
      selectedAssetId: assetId,
      isDrawerOpen: true,
    });
  },

  closeDrawer: () => {
    set({
      isDrawerOpen: false,
    });
  },

  setPartnerFilter: (partnerFilter: PartnerFilter) => {
    set({ partnerFilter });
  },

  setStatusFilter: (statusFilter: StatusFilter) => {
    set({ statusFilter });
  },

  setSearchQuery: (searchQuery: string) => {
    set({ searchQuery });
  },

  resetFilters: () => {
    set({
      partnerFilter: "All Partners",
      statusFilter: "All Statuses",
      searchQuery: "",
    });
  },
}));
