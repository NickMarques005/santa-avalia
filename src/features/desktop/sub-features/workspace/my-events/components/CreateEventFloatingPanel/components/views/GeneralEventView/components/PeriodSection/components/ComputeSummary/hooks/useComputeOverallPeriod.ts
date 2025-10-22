import { parseDateLocal } from "./useComputeSummary";

export const useComputeOverallPeriod = (startDate: string, endDate?: string | null) => {
  const start = parseDateLocal(startDate);
  const end = parseDateLocal(endDate ?? startDate);

  if (!start) return "Data inválida";

  const fmtDate = (d: Date) => d.toLocaleDateString();

  return endDate && endDate !== startDate ? `${fmtDate(start)} — ${fmtDate(end!)}` : fmtDate(start);
};