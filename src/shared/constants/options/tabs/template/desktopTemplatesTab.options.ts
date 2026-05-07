import { TabOption } from "@/shared/types/components/tab.types";
import { LuBookOpen, LuClipboardPen, LuLayers } from "react-icons/lu";
export type TemplatesTabType = "forms" | "disciplines" | "reports";

export const desktopTemplatesTabOptions: TabOption<TemplatesTabType>[] = [{
  label: "Formulários",
  value: "forms",
  icon: LuClipboardPen
}, {
  label: "Disciplinas",
  value: "disciplines",
  icon: LuBookOpen
}, {
  label: "Relatórios",
  value: "reports",
  icon: LuLayers
}];