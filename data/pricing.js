import { PLAN_ADDONS, PLANS, SITE } from "./site";

/**
 * All prices on the website, in one shape.
 * BUILT_IN is used until new plans are on sale in the CoDesk admin. After that
 * fromOffer() turns the server's answer into the same shape.
 */

export const formatRs = (amount) => `Rs ${Math.round(amount).toLocaleString("en-US")}`;

const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export const BUILT_IN = {
  live: false,
  plans: PLANS,
  addons: PLAN_ADDONS,
  saving: 20,
  trialDays: 14,
  from: 6000,
  names: ["Launch", "Scale", "Enterprise"],
  typical: { name: "Scale", monthly: 16500 },
  included: [
    "Offline-first POS",
    "Live inventory",
    "Sales & stock reports",
    "Role-based access",
    "Daily backups",
    "Phone & email support",
  ],
  compare: null,
  // extras: one row per slider. price is for one more a month, null when it cannot be bought.
  estimator: [
    { name: "Launch", monthly: 7500, annual: 6000, included: { branches: 1, users: 1, dms: 0, stores: 0 } },
    { name: "Scale", monthly: 16500, annual: 13200, included: { branches: 2, users: 3, dms: 0, stores: -1 } },
  ].map((plan) => ({
    name: plan.name,
    monthly: plan.monthly,
    annual: plan.annual,
    extras: [
      { id: "branches", label: "Shops", line: "extra shops", included: plan.included.branches, monthly: 2500, annual: 2500, max: 15 },
      { id: "users", label: "People", line: "extra people", included: plan.included.users, monthly: 1500, annual: 1500, max: 40 },
      { id: "dms", label: "Van sales reps", line: "van sales reps", included: 0, monthly: 3500, annual: 3500, max: 15 },
      { id: "stores", label: "Online stores", line: "online stores", covered: "Online store sync", included: plan.included.stores, monthly: 1500, annual: 1500, max: 4 },
    ],
  })),
};

const perMonth = (yearly) => Math.round(yearly / 12);

/** Included + the price of one more, as shown on a plan card. */
function sizeOf(limit, addon, one, many) {
  const unlimited = limit === null || limit < 0;
  const more = !unlimited && addon?.price_monthly > 0 ? `+ ${formatRs(addon.price_monthly)}\nper extra ${one}` : "";
  return [unlimited ? `Unlimited ${many}` : count(limit, one, many), more];
}

export function fromOffer(offer) {
  const cards = offer.plans;
  const priced = cards.filter((plan) => !plan.price_on_request);
  if (!cards.length) return null;

  const monthlyOf = (plan) => plan.price_monthly ?? perMonth(plan.price_yearly);
  const annualOf = (plan) => perMonth(plan.price_yearly);
  const savingOf = (plan) => Math.max(0, Math.round((1 - annualOf(plan) / monthlyOf(plan)) * 100));
  const addonOf = (plan, kind) => plan.addons.find((addon) => addon.kind === kind);
  // The middle one of three or more, else none.
  const featured = cards.length > 2 ? cards[Math.floor((cards.length - 1) / 2)].id : null;

  const plans = cards.map((plan) => ({
    id: plan.id,
    name: plan.name,
    kicker: plan.description || "",
    monthly: plan.price_on_request ? null : monthlyOf(plan),
    annual: plan.price_on_request ? null : annualOf(plan),
    saving: plan.price_on_request ? 0 : savingOf(plan),
    branches: sizeOf(plan.max_branches, addonOf(plan, "branches"), "branch", "branches"),
    users: sizeOf(plan.max_users, addonOf(plan, "users"), "user", "users"),
    cta: plan.price_on_request ? "Talk to sales" : "Start free trial",
    featured: plan.id === featured,
    features: [plan.includes_plan && `Everything in ${plan.includes_plan}`, ...plan.highlights].filter(Boolean),
  }));

  // One line per add-on, with the lowest price it is sold at.
  const sold = new Map();
  for (const plan of cards)
    for (const addon of plan.addons) {
      const seen = sold.get(addon.id) || { ...addon, prices: [] };
      seen.prices.push(addon.price_monthly);
      sold.set(addon.id, seen);
    }
  const addons = [...sold.values()].map((addon) => {
    const low = Math.min(...addon.prices);
    const varies = addon.prices.some((price) => price !== low);
    return {
      name: addon.name,
      price: low > 0 ? `${varies ? "From " : ""}${formatRs(low)} / mo` : varies ? "Free on some plans" : "Free",
      detail: addon.description || (addon.unit_label ? `Price per ${addon.unit_label}` : ""),
    };
  });

  const inEvery = offer.compare
    .flatMap((group) => group.modules)
    .filter((module) => module.plans.length === cards.length)
    .slice(0, 5)
    .map((module) => module.label);

  const size = (key) => cards.map((plan) => (plan[key] === null || plan[key] < 0 ? "Unlimited" : String(plan[key])));
  const extra = (kind) =>
    cards.map((plan) => {
      const addon = addonOf(plan, kind);
      return addon ? `${formatRs(addon.price_monthly)} / mo` : false;
    });
  const extraRow = (label, values) => (values.some(Boolean) ? [[label, ...values]] : []);

  const slider = (plan, id, label, line, limit, addon, max) => {
    const unlimited = limit === null || limit < 0;
    if (!unlimited && !addon && !limit) return null;
    return {
      id,
      label,
      line,
      included: unlimited ? -1 : limit,
      monthly: addon ? addon.price_monthly : null,
      annual: addon ? perMonth(addon.price_yearly || addon.price_monthly * 12) : null,
      max: addon ? Math.max(max, limit + 5) : unlimited ? max : Math.max(limit, 1),
    };
  };

  const cheapest = priced.length ? Math.min(...priced.map(annualOf)) : null;
  const typical = priced.find((plan) => plan.id === featured) || priced[priced.length - 1];
  const trials = cards.map((plan) => plan.trial_days);

  return {
    live: true,
    plans,
    addons,
    saving: priced.length && priced.every((plan) => savingOf(plan) === savingOf(priced[0])) ? savingOf(priced[0]) : 0,
    trialDays: Math.min(...trials),
    from: cheapest,
    names: cards.map((plan) => plan.name),
    typical: typical ? { name: typical.name, monthly: monthlyOf(typical) } : null,
    included: [...inEvery, "Phone & email support"],
    compare: [
      {
        group: "Capacity & Branches",
        rows: [
          ["Included branches", ...size("max_branches")],
          ["Included users", ...size("max_users")],
          ...extraRow("Additional branch rate", extra("branches")),
          ...extraRow("Additional user rate", extra("users")),
        ],
      },
      ...offer.compare.map((group) => ({
        group: group.label,
        rows: group.modules.map((module) => [module.label, ...cards.map((plan) => module.plans.includes(plan.id))]),
      })),
    ],
    estimator: priced.map((plan) => ({
      name: plan.name,
      monthly: monthlyOf(plan),
      annual: annualOf(plan),
      extras: [
        slider(plan, "branches", "Shops", "extra shops", plan.max_branches, addonOf(plan, "branches"), 15),
        slider(plan, "users", "People", "extra people", plan.max_users, addonOf(plan, "users"), 40),
        ...plan.addons
          .filter((addon) => addon.kind === "quantity")
          .map((addon) => slider(plan, addon.id, addon.name, addon.name, addon.included_quantity, addon, 15)),
      ].filter(Boolean),
    })),
  };
}

const list = (names) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`);

/** "Plans from Rs 6,000 a month" for page descriptions. */
export const fromText = (pricing) => (pricing.from ? `Plans from ${formatRs(pricing.from)} a month.` : "");

/** The site description, with today's lowest price in it. */
export const siteDescription = (pricing) =>
  SITE.description.replace(/ ?Plans from Rs [\d,]+ a month\./, fromText(pricing) && ` ${fromText(pricing)}`);

export const planNames = (pricing) => list(pricing.names);

/** Swaps the sentences that name a price or plan, only when live plans are used. */
export const withLivePrices = (pricing) => (faq) => {
  if (!pricing.live) return faq;
  if (faq.q.startsWith("How much does CoDesk cost")) {
    const lines = pricing.plans.map((plan) =>
      plan.monthly === null
        ? `The price of ${plan.name} is agreed with you.`
        : `${plan.name} is ${formatRs(plan.monthly)} a month, or ${formatRs(plan.annual)} a month when paid yearly, with ${plan.branches[0]} and ${plan.users[0]}.`,
    );
    const extras = pricing.addons.map((addon) => `${addon.name}: ${addon.price}.`);
    return { ...faq, a: [...lines, ...extras].join(" ") };
  }
  if (faq.q.startsWith("What happens after the 14-day")) {
    return { ...faq, q: `What happens after the ${pricing.trialDays}-day free trial?`, a: faq.a.replace("After 14 days", `After ${pricing.trialDays} days`).replace("a Launch or Scale plan", "a plan") };
  }
  return faq;
};
