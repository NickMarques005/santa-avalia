import { TabOption } from "@/shared/types/components/tab.types";
import {
  LuClipboardPen,
  LuFileChartColumn,
  LuFolderOpen,
  LuListChecks,
} from "react-icons/lu";
import { FaRegUser } from "react-icons/fa6";
export type CurrentEventViewTabType =
  | "general"
  | "projects"
  | "members"
  | "activities"
  | "reports";

export const currentEventViewTabOptions: TabOption<CurrentEventViewTabType>[] =
  [
    {
      label: "Geral",
      value: "general",
      icon: LuClipboardPen,
    },
    {
      label: "Projetos",
      value: "projects",
      icon: LuFolderOpen,
    },
    {
      label: "Membros",
      value: "members",
      icon: FaRegUser,
    },
    {
      label: "Atividades",
      value: "activities",
      icon: LuListChecks,
    },
    {
      label: "Relatórios",
      value: "reports",
      icon: LuFileChartColumn,
    },
  ];
