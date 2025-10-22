import { TabOption } from "@/shared/components/tab/BaseTabsBar/types";

export type TemplatesTabType = "forms" | "disciplines" | "reports";

export const desktopTemplatesTabOptions: TabOption<TemplatesTabType>[] = [
  { label: "Formulários", value: "forms", iconName: "LuClipboardPen" },
  { label: "Disciplinas", value: "disciplines", iconName: "LuBookOpen" },
  { label: "Relatórios", value: "reports", iconName: "LuLayers" },
];