"use client";

import { createContext, useContext } from "react";
import { BUILT_IN } from "@/data/pricing";

const PricingContext = createContext(BUILT_IN);

export function PricingProvider({ value, children }) {
  return <PricingContext.Provider value={value}>{children}</PricingContext.Provider>;
}

export const usePricing = () => useContext(PricingContext);
