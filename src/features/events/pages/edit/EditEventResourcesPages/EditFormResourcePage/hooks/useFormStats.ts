import { useMemo } from "react";
import {
  FORM_STATS_CONFIG,
  FormStatKey,
} from "../constants/formStats.constants";
import { FormStatusCounts } from "./useFormStatusCounts";

export interface FormStatResult {
  key: FormStatKey;
  icon: (typeof FORM_STATS_CONFIG)[number]["icon"];
  label: string;
  value: number;
}

// Recebe os totais já calculados (useFormStatusCounts, 3 buscas leves via
// API) — não conta mais a partir de um array de forms em memória, já que a
// listagem principal é paginada server-side.
export const useFormStats = (counts: FormStatusCounts): FormStatResult[] => {
  return useMemo(() => {
    return FORM_STATS_CONFIG.map((config) => ({
      ...config,
      value: counts[config.key],
    }));
  }, [counts]);
};
