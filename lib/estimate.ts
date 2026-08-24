export type ProjectType = "hogar" | "industria";

export type QuoteFormData = {
  name: string;
  phone: string;
  city: string;
  projectType: ProjectType;
  monthlyBill: number;
};

export type QuoteEstimate = {
  kwhMonth: number;
  monthlySavings: number;
  yearlySavings: number;
  kWp: number;
  panels: number;
  investment: number;
  paybackYears: number;
  newMonthlyBill: number;
};

const KWH_PRICE_COP = 780;
const SUN_HOURS_PER_MONTH = 135;
const PANEL_WATTS = 550;
const COST_PER_KWP: Record<ProjectType, number> = {
  hogar: 4_800_000,
  industria: 4_200_000,
};
const SAVINGS_RATE: Record<ProjectType, number> = {
  hogar: 0.68,
  industria: 0.55,
};

export function estimateQuote(
  monthlyBill: number,
  projectType: ProjectType,
): QuoteEstimate {
  const bill = Math.max(0, monthlyBill);
  const savingsRate = SAVINGS_RATE[projectType];
  const kwhMonth = bill / KWH_PRICE_COP;
  const monthlySavings = bill * savingsRate;
  const kWp = Math.max(1.1, (kwhMonth * savingsRate) / SUN_HOURS_PER_MONTH);
  const investment = kWp * COST_PER_KWP[projectType];
  const yearlySavings = monthlySavings * 12;

  return {
    kwhMonth,
    monthlySavings,
    yearlySavings,
    kWp,
    panels: Math.ceil((kWp * 1000) / PANEL_WATTS),
    investment,
    paybackYears: yearlySavings > 0 ? investment / yearlySavings : 0,
    newMonthlyBill: bill - monthlySavings,
  };
}

export function formatCOP(value: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}
