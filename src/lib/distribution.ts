import type { D1Database } from "@cloudflare/workers-types";
import { getCloudflareContext } from "@opennextjs/cloudflare";


export interface DistributionArea {
  id: string;
  name: string;
  coordinates: string | null;
  description: string | null;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export async function getDistributionAreas(): Promise<DistributionArea[]> {
  try {
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;

    if (!DB) {
      throw new Error("D1 database binding not available");
    }

    const result = await DB.prepare(
      `SELECT id, name, coordinates, description, active, created_at, updated_at
       FROM distribution_areas
       WHERE active = 1
       ORDER BY name ASC`
    ).all() as { results: DistributionArea[] };

    return result.results || [];
  } catch (error) {
    console.error("Failed to fetch distribution areas from D1:", error);
    throw new Error("Database unavailable");
  }
}