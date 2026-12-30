import { cache } from "react";
import { BUILT_IN, fromOffer } from "./pricing";

/**
 * Plans from the CoDesk server, checked again every 5 minutes.
 * ERP_API_URL is the server address, like https://api.example.com/api/v1.
 * Without it, or until new plans are on sale, the built-in prices are used.
 */
const API = (process.env.ERP_API_URL || "").replace(/\/$/, "");

// The last good answer, so a short outage never brings old prices back.
let last = null;

export const getPricing = cache(async () => {
  if (!API) return BUILT_IN;
  try {
    const response = await fetch(`${API}/plans/offer`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Server answered ${response.status}`);
    const { data } = await response.json();
    last = fromOffer(data) || BUILT_IN;
    return last;
  } catch (error) {
    if (last) return last;
    // While the site runs, an error makes Next.js keep the page it already has.
    if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.warn(`Could not read the plans, using the built-in prices: ${error.message}`);
    return BUILT_IN;
  }
});
