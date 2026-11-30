import { NextRequest, NextResponse } from "next/server";
import rawAssets from "@/data/omlAssets.json";
import { computeConsortiumMetrics } from "@/lib/telemetry";
import type { OmlAsset } from "@/types/oml";

const baseAssets: OmlAsset[] = rawAssets as OmlAsset[];

export async function GET(request: NextRequest): Promise<NextResponse> {
  const tickParam = request.nextUrl.searchParams.get("tick");
  const tickSeed = tickParam ? Number(tickParam) : 0;

  const assets: OmlAsset[] = baseAssets.map((asset, index) => {
    if (!tickSeed) {
      return asset;
    }

    // Subtle deterministic micro-variance on telemetry polls (+/- 0.35% production)
    const wave = Math.sin((tickSeed / 10000) + index * 1.37);
    const prodVariance = Math.round(asset.dailyProductionBpd * 0.0035 * wave);
    const gasVariance = Number((0.15 * wave).toFixed(1));

    return {
      ...asset,
      dailyProductionBpd: Math.max(0, asset.dailyProductionBpd + prodVariance),
      gasUtilizationPct: Math.min(
        99.5,
        Math.max(50, Number((asset.gasUtilizationPct + gasVariance).toFixed(1)))
      ),
      lastUpdated: new Date().toISOString(),
    };
  });

  const metrics = computeConsortiumMetrics(assets);

  return NextResponse.json(
    { assets, metrics },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
