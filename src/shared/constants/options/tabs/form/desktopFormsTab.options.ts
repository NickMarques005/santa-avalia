import { TabOption } from "@/shared/components/tab/BaseTabsBar/types";

export type FormsTabType = "general" | "myForms" | "projectForms";

export const desktopFormsTabOptions: TabOption<FormsTabType>[] = [
  { label: "Geral", value: "general", iconName: "LuClipboardPen" },
  { label: "Meus formulários", value: "myForms", iconName: "FaRegUser" },
  { label: "Formulários de Projetos", value: "projectForms", iconName: "LuBuilding" },
];