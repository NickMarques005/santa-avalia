import { TabOption } from "@/shared/types/components/tab.types";
import {
  LuLayoutDashboard,
  LuFolderOpen,
  LuClipboardCheck,
  LuCalendarClock,
  LuSettings,
} from "react-icons/lu";

export type CurrentEventLiveTabType =
  | "dashboard"
  | "sessions"
  | "projects"
  | "evaluations"
  | "settings";

export const currentEventLiveTabOptions: TabOption<CurrentEventLiveTabType>[] =
  [
    {
      value: "dashboard",
      label: "Geral",
      icon: LuLayoutDashboard,
    },
    {
      value: "sessions",
      label: "Sessões",
      icon: LuCalendarClock,
    },
    {
      value: "projects",
      label: "Projetos",
      icon: LuFolderOpen,
    },
    {
      value: "evaluations",
      label: "Avaliações",
      icon: LuClipboardCheck,
    },
    {
      value: "settings",
      label: "Configurações",
      icon: LuSettings,
    },
  ] as const;
