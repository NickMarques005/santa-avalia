import { TabOption } from "@/shared/types/components/tab.types";
import { LuInfo, LuCalendarDays, LuMapPin } from "react-icons/lu";

export type EditEventInfoTabType = "basic" | "period" | "location";

export const editEventInfoTabOptions: TabOption<EditEventInfoTabType>[] = [
  { label: "Básico", value: "basic", icon: LuInfo },
  { label: "Período", value: "period", icon: LuCalendarDays },
  { label: "Local", value: "location", icon: LuMapPin },
];
