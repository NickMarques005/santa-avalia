import { TabOption } from "@/shared/types/components/tab.types";
import { LuFileText, LuHistory, LuLayoutTemplate, LuSettings } from "react-icons/lu";
export type BuildFormTabType = "form" | "templates" | "recent" | "settings";

export const buildFormTabOptions: TabOption<BuildFormTabType>[] = [
  {
    label: "Formulário",
    value: "form",
    icon: LuFileText,
  },
  {
    label: "Templates",
    value: "templates",
    icon: LuLayoutTemplate,
  },
  {
    label: "Recentes",
    value: "recent",
    icon: LuHistory,
  },
  {
    label: "Configurações",
    value: "settings",
    icon: LuSettings,
  },
];
