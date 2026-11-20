import { TabOption } from "@/shared/types/components/tab.types";
import { LuCalendar, LuClock } from "react-icons/lu";
import { SiGoogleforms } from "react-icons/si";
import { TbCube } from "react-icons/tb";
export type FormSelectionTabType = "recent" | "events" | "templates" | "google";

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
    label: "Templates",
    value: "templates",
    icon: TbCube,
  },
  {
    label: "Google Forms",
    value: "google",
    icon: SiGoogleforms,
  },
];
