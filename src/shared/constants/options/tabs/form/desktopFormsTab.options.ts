import { TabOption } from "@/shared/types/components/tab.types";
import { LuBuilding, LuClipboardPen } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa6";
export type FormsTabType = "general" | "myForms" | "projectForms";

export const desktopFormsTabOptions: TabOption<FormsTabType>[] = [
  {
    label: "Geral",
    value: "general",
    icon: LuClipboardPen,
  },
  {
    label: "Meus formulários",
    value: "myForms",
    icon: FaRegUser,
  },
  {
    label: "Formulários de Projetos",
    value: "projectForms",
    icon: LuBuilding,
  },
];
