import type { ConsortiumMetrics, OmlAsset } from "@/types/oml";

export function computeConsortiumMetrics(assets: OmlAsset[]): ConsortiumMetrics {
  const count = assets.length;
  if (count === 0) {
    return {
      totalDailyProductionBpd: 0,
      productionDeltaPct: 0,
      overallTransitionPct: 0,
      transitionDeltaPct: 0,
      consortiumHseIncidentFreeDays: 0,
      avgGasUtilizationPct: 0,
      gasUtilizationDeltaPct: 0,
      activeAssetCount: 0,
      totalAssetCount: 0,
      periodLabel: "November 2026",
      lastSyncedAt: new Date().toISOString(),
    };
  }

  const totalDailyProductionBpd = assets.reduce(
    (sum, asset) => sum + asset.dailyProductionBpd,
    0
  );

  const weightedProdDelta =
    assets.reduce(
      (sum, asset) => sum + asset.dailyProductionBpd * asset.productionDeltaPct,
      0
    ) / totalDailyProductionBpd;

  const overallTransitionPct = Math.round(
    assets.reduce((sum, asset) => sum + asset.transitionProgressPct, 0) / count
  );

  const avgGasUtilizationPct = Number(
    (
      assets.reduce((sum, asset) => sum + asset.gasUtilizationPct, 0) / count
    ).toFixed(1)
  );

  // Consortium-wide continuous streak since the last Tier-1 recordable incident across active clusters
  const consortiumHseIncidentFreeDays = Math.min(
    ...assets.map((asset) => asset.hseIncidentFreeDays)
  );

  const activeAssetCount = assets.filter(
    (asset) => asset.status === "Operational"
  ).length;

  return {
    totalDailyProductionBpd,
    productionDeltaPct: Number(weightedProdDelta.toFixed(1)),
    overallTransitionPct,
    transitionDeltaPct: 6.2,
    consortiumHseIncidentFreeDays,
    avgGasUtilizationPct,
    gasUtilizationDeltaPct: 1.8,
    activeAssetCount,
    totalAssetCount: count,
    periodLabel: "November 2026",
    lastSyncedAt: new Date().toISOString(),
  };
}
