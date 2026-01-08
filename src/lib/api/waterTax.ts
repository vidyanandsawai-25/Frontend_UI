// src/lib/api/waterTax.ts
import { WaterCitizenLandingData } from "@/types/water-tax.types";

const BASE = process.env.WT_API_BASE || "https://api.example.com";

export async function fetchLandingData(): Promise<WaterCitizenLandingData> {
  try {
    const res = await fetch(`${BASE}/citizen/landing`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "force-cache", // change to 'no-store' if truly dynamic
      // optional: add https.Agent handling for dev similar to getServices()
    });

    if (!res.ok) {
      throw new Error(`Landing API error ${res.status}`);
    }

    const data = (await res.json()) as WaterCitizenLandingData;
    return data;
  } catch (err) {
    console.error("fetchLandingData error:", err);
    // Fallback minimal payload so LandingScreen can render
    return {
      branding: {
        corporationName: "Municipal Corporation",
        portalName: "AquaFlow Portal",
        versionTag: "v2.0 Aqua",
        systemStatus: "Unknown",
      },
      heroKicker: "Water Services",
      heroTitleLine1: "Welcome to",
      heroTitleAccent: "Aqua",
      heroTitleLine3: "Portal",
      heroDescription: "Manage your water services.",
      stats: [],
    };
  }
}