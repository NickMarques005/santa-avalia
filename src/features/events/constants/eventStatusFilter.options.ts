import { buildEventLifecycleFilterOptions } from "@/shared/constants/controls/filter/filterMap";

export const eventStatusFilterOptions = buildEventLifecycleFilterOptions([
  "upcoming",
  "inProgress",
  "closed",
  "completed",
  "cancelled",
]);
