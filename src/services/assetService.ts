import axios from "axios";
import type { AssetsApiResponse, OmlAsset } from "@/types/oml";

const apiClient = axios.create({
  baseURL: "/api",
  timeout: 8000,
  headers: {
    "Content-Type": "application/json",
  },
});

export async function fetchConsortiumAssets(
  simulateTick = false
): Promise<AssetsApiResponse> {
  const response = await apiClient.get<AssetsApiResponse>("/assets", {
    params: simulateTick ? { tick: Date.now() } : undefined,
  });
  return response.data;
}

export async function fetchAssetById(id: string): Promise<OmlAsset> {
  const response = await apiClient.get<OmlAsset>(`/assets/${id}`);
  return response.data;
}
