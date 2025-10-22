import { TabOption } from "@/shared/components/tab/BaseTabsBar/types";

export type CurrentEventViewTabType =
  | "general"
  | "projects"
  | "members"
  | "activities"
  | "reports";

export const currentEventViewTabOptions: TabOption<CurrentEventViewTabType>[] = [
  { label: "Geral", value: "general", iconName: "LuClipboardPen" },
  { label: "Projetos", value: "projects", iconName: "LuFolderOpen" },
  { label: "Membros", value: "members", iconName: "FaRegUser" },
  { label: "Atividades", value: "activities", iconName: "LuListChecks" },
  { label: "Relatórios", value: "reports", iconName: "LuFileChartColumn" },
];