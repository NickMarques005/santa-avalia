import { TabOption } from "@/shared/types/components/tab.types";
import {
  LuActivity,
  LuBox,
  LuClipboardPen,
  LuInfo,
  LuListChecks,
  LuSettings,
} from "react-icons/lu";
import { FaRegUser } from "react-icons/fa6";
import { BiMessageRounded } from "react-icons/bi";
export type CurrentEventEditTabType =
  | "general"
  | "resources"
  | "info"
  | "members"
  | "chat"
  | "tasks"
  | "activities"
  | "settings";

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
      label: "Membros",
      value: "members",
      icon: FaRegUser,
    },
    {
      label: "Chat",
      value: "chat",
      icon: BiMessageRounded,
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
  ];
