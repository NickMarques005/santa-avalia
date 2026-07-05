/**
 * Sorts e filtros por feature, compostos a partir dos valores globais
 * (GLOBAL_SORTER_MAP / GLOBAL_PERIOD_FILTER_MAP) via Extract/Pick.
 * Isso garante que cada feature só usa um subconjunto válido do mapa
 * canônico, sem duplicar literais string em múltiplos lugares.
 */

import { GlobalLifecycleFilterValue, GlobalPeriodFilterValue } from "@/shared/constants/controls/filter/filterMap";
import { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";

export type NextEventsSortType = Extract<
  GlobalSorterValue,
  "dateAsc" | "dateDesc" | "nameAsc" | "nameDesc" | "mostUsed"
>;

export type NextEventsFilterType =
  | "all"
  | Extract<GlobalPeriodFilterValue, "thisWeek" | "thisMonth">;

export type CompletedEventsSortType = Extract<
  GlobalSorterValue,
  "dateAsc" | "dateDesc" | "nameAsc" | "nameDesc" | "mostUsed"
>;

export type CompletedEventsFilterType =
  | "all"
  | Extract<
      GlobalPeriodFilterValue,
      "lastMonth" | "last3Months" | "thisYear"
    >;

export type AvailableEventsLifecycleFilterType = GlobalLifecycleFilterValue;