import { TabOption } from "@/shared/types/components/tab.types";
import { LuCalendar, LuClock } from "react-icons/lu";
import { SiGoogleforms } from "react-icons/si";
export type FormSelectionTabType = "recent" | "events" | "google";

export const formSelectionTabOptions: TabOption<FormSelectionTabType>[] = [
  {
    label: "Recente",
    value: "recent",
    icon: LuClock,
  },
  {
    label: "Eventos",
    value: "events",
    icon: LuCalendar,
  },
  {
    label: "Google Forms",
    value: "google",
    icon: SiGoogleforms,
  },
];
