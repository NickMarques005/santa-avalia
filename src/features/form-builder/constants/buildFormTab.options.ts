import { TabOption } from "@/shared/types/components/tab.types";
import { LuFileText, LuLayoutTemplate, LuSettings } from "react-icons/lu";
export type BuildFormTabType = "form" | "templates" | "settings";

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
    label: "Configurações",
    value: "settings",
    icon: LuSettings,
  },
];
