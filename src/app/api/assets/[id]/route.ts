import { NextRequest, NextResponse } from "next/server";
import rawAssets from "@/data/omlAssets.json";
import type { OmlAsset } from "@/types/oml";

const baseAssets: OmlAsset[] = rawAssets as OmlAsset[];

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(
  _request: NextRequest,
  context: RouteContext
): Promise<NextResponse> {
  const { id } = await context.params;
  const asset = baseAssets.find((item) => item.id === id);

  if (!asset) {
    return NextResponse.json(
      { error: "Asset not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(asset, {
    headers: { "Cache-Control": "no-store" },
  });
}
