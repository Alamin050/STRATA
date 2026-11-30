export type ConsortiumPartner =
  | "ND Western"
  | "Aradel"
  | "First E&P"
  | "Waltersmith"
  | "Petrolin";

export type OperationalStatus =
  | "Operational"
  | "Transitioning"
  | "Audit Pending";

export type MilestoneStage =
  | "Legal Transfer"
  | "Staff Integration"
  | "Technical Audit"
  | "Full Operational Control";

export type MilestoneStatus = "Completed" | "In Progress" | "Pending";

export interface HandoverMilestone {
  stage: MilestoneStage;
  status: MilestoneStatus;
  completedDate: string | null;
  owner: string;
}

export interface OmlCoordinates {
  lat: number;
  lon: number;
  mapX: number;
  mapY: number;
}

export interface OmlAsset {
  id: string;
  code: string;
  name: string;
  state: "Delta" | "Bayelsa" | "Rivers" | "Imo";
  terrain: "Onshore" | "Swamp" | "Shallow Offshore";
  leadPartner: ConsortiumPartner;
  status: OperationalStatus;
  dailyProductionBpd: number;
  productionDeltaPct: number;
  gasUtilizationPct: number;
  hseIncidentFreeDays: number;
  transitionProgressPct: number;
  areaSqKm: number;
  producingWells: number;
  flowStations: string[];
  coordinates: OmlCoordinates;
  milestones: HandoverMilestone[];
  lastUpdated: string;
}

export interface ConsortiumMetrics {
  totalDailyProductionBpd: number;
  productionDeltaPct: number;
  overallTransitionPct: number;
  transitionDeltaPct: number;
  consortiumHseIncidentFreeDays: number;
  avgGasUtilizationPct: number;
  gasUtilizationDeltaPct: number;
  activeAssetCount: number;
  totalAssetCount: number;
  periodLabel: string;
  lastSyncedAt: string;
}

export interface AssetsApiResponse {
  assets: OmlAsset[];
  metrics: ConsortiumMetrics;
}
