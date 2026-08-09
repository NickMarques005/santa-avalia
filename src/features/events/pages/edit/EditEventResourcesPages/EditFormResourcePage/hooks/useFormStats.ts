import { useMemo } from "react";
import { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";
import {
  FORM_STATS_CONFIG,
  FormStatKey,
} from "../constants/formStats.constants";

export interface FormStatResult {
  key: FormStatKey;
  icon: (typeof FORM_STATS_CONFIG)[number]["icon"];
  label: string;
  value: number;
}

export const useFormStats = (forms: EditFormItem[]): FormStatResult[] => {
  return useMemo(() => {
    const total = forms.length;
    const published = forms.filter((f) => f.status === "published").length;
    const draft = forms.filter((f) => f.status === "draft").length;
    const archived = forms.filter((f) => f.status === "archived").length;

    const valueByKey: Record<FormStatKey, number> = {
      total,
      published,
      draft,
      archived,
    };

    return FORM_STATS_CONFIG.map((config) => ({
      ...config,
      value: valueByKey[config.key],
    }));
  }, [forms]);
};
