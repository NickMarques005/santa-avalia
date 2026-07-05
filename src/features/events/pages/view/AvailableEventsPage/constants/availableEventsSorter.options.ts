import { GLOBAL_SORTER_MAP } from "@/shared/constants/controls/sorter/sorterMap";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type AvailableEventSorterValue = Extract<
  keyof typeof GLOBAL_SORTER_MAP,
  "dateDesc" | "dateAsc" | "nameAsc" | "nameDesc"
>;

const AVAILABLE_EVENT_SORTER_KEYS: AvailableEventSorterValue[] = [
  "dateDesc",
  "dateAsc",
  "nameAsc",
  "nameDesc",
];

export const availableEventSorterOptions: SelectDropdownOption<AvailableEventSorterValue>[] =
  AVAILABLE_EVENT_SORTER_KEYS.map((key) => ({
    label: GLOBAL_SORTER_MAP[key].label,
    value: key,
  }));
