import { TabOption } from "@/shared/types/components/tab.types";
import {
  LuActivity,
  LuBox,
  LuCalendarClock,
  LuClipboardPen,
  LuInfo,
  LuListChecks,
  LuSettings,
  LuShieldAlert,
} from "react-icons/lu";
import { FaRegUser } from "react-icons/fa6";
export type CurrentEventEditTabType =
  | "general"
  | "resources"
  | "info"
  | "members"
  | "tasks"
  | "activities"
  | "settings"
  | "management"
  | "sessions";

export const currentEventEditTabOptions: TabOption<CurrentEventEditTabType>[] =
  [
    {
      label: "Geral",
      value: "general",
      icon: LuClipboardPen,
    },
    {
      label: "Recursos",
      value: "resources",
      icon: LuBox,
    },
    {
      label: "Informações",
      value: "info",
      icon: LuInfo,
    },
    {
      label: "Sessões",
      value: "sessions",
      icon: LuCalendarClock,
    },
    {
      label: "Membros",
      value: "members",
      icon: FaRegUser,
    },
    {
      label: "Tarefas",
      value: "tasks",
      icon: LuListChecks,
    },
    {
      label: "Atividades",
      value: "activities",
      icon: LuActivity,
    },
    {
      label: "Configurações",
      value: "settings",
      icon: LuSettings,
    },
    {
      label: "Gestão",
      value: "management",
      icon: LuShieldAlert,
    },
  ];
