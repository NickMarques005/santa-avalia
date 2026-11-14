import { useMemo } from "react";
import { WEEKDAY_LABELS } from "@/shared/constants/labels/default-period.labels";
import { useGetAdminFormsActivity } from "@/features/admin/services/dashboard/adminDashboard.api";
import type { AdminFormsActivity } from "@/features/admin/types/adminDashboard.types";

export interface FormsActivityDay {
  day: string; // "Seg", "Ter", etc.
  responses: number;
}

export type FormsActivityData = Omit<AdminFormsActivity, "daily"> & {
  /** Respostas por dia nos últimos 7 dias */
  sparkData: FormsActivityDay[];
};

/** Formulários de eventos em andamento (`GET /admin/dashboard/forms-activity`). */
export function useFormsActivityBehavior() {
  const { data: response, isLoading } = useGetAdminFormsActivity();
  const activity = response?.data;

  const data = useMemo<FormsActivityData | null>(() => {
    if (!activity) return null;
    const { daily, ...rest } = activity;
    return {
      ...rest,
      sparkData: daily.map((d) => ({ day: WEEKDAY_LABELS[new Date(d.date).getUTCDay()], responses: d.responses })),
    };
  }, [activity]);

  return { data, isLoading };
}
