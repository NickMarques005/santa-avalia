import { buildPeriodFilterOptions } from "@/shared/constants/controls/filter/filterMap";

export const eventPeriodFilterOptions = buildPeriodFilterOptions([
  "thisWeek",
  "thisMonth",
  "next30Days",
  "next3Months",
]);
