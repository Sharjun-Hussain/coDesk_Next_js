"use client";

import { formatRs } from "@/data/pricing";
import { Store } from "./Icons";
import { Box } from "./ModuleScenes";
import { usePricing } from "./PricingContext";

const HEIGHTS = [9, 14, 20.4];

/* Pricing: each plan holds more shops. The picture has room for three. */
export default function PlansScene() {
  const { plans } = usePricing();
  return plans.slice(0, 3).map((plan, i) => {
    const shops = Number.parseInt(plan.branches[0], 10);
    const count = Math.min(10, Number.isNaN(shops) ? 10 : shops);
    const h = HEIGHTS[i];
    return (
      <Box
        key={plan.name}
        x={0.6 + i * 9.8}
        y={21.4 - h}
        w={9.2}
        h={h}
        m="up"
        t={0.2 + i * 0.7}
        className={`mc ps-plan${i === 1 ? " is-yellow" : ""}`}
      >
        <div>
          {Array.from({ length: i === 0 ? Math.min(count, 3) : i === 1 ? Math.min(count, 6) : count }, (_, n) => (
            <i key={n} data-m="pop" style={{ "--t": `${0.6 + i * 0.7 + n * 0.1}s` }}>
              <Store size={20} />
            </i>
          ))}
        </div>
        {plan.name}
        <b>{plan.annual === null ? "Custom" : formatRs(plan.annual)}</b>
      </Box>
    );
  });
}
