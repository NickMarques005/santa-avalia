import { buildPeriodFilterOptions } from "@/shared/constants/controls/filter/filterMap";

export const eventUpdatedFilterOptions = buildPeriodFilterOptions([
  "thisWeek",
  "thisMonth",
  "last3Months",
  "thisYear",
]);
