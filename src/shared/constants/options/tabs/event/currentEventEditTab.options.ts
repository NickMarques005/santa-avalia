import { TabOption } from "@/shared/types/components/tab.types";

export type CurrentEventEditTabType =
  | "general"
  | "resources"
  | "info"
  | "members"
  | "chat"
  | "activities"
  | "settings";

export const currentEventEditTabOptions: TabOption<CurrentEventEditTabType>[] = [
  { label: "Geral", value: "general", iconName: "LuClipboardPen" },
  { label: "Recursos", value: "resources", iconName: "LuBox" },
  { label: "Informações", value: "info", iconName: "LuInfo"},
  { label: "Membros", value: "members", iconName: "FaRegUser" },
  { label: "Chat", value: "chat", iconName: "BiMessageRounded" },
  { label: "Atividades", value: "activities", iconName: "LuListChecks" },
  { label: "Configurações", value: "settings", iconName: "LuSettings" },
];