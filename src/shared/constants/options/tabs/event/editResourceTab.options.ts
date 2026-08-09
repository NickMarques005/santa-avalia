import { TabOption } from "@/shared/types/components/tab.types";
import {
  LuLayoutGrid,
  LuBookOpen,
  LuClipboardList,
  LuStar,
  LuChartBarBig,
  LuFolderOpen,
} from "react-icons/lu";

export type EditResourceTabType =
  | "overview"
  | "projects"
  | "disciplines"
  | "forms"
  | "evaluations"
  | "reports";

export const editResourceTabOptions: TabOption<EditResourceTabType>[] = [
  { label: "Visão Geral", value: "overview", icon: LuLayoutGrid },
  { label: "Projetos", value: "projects", icon: LuFolderOpen },
  { label: "Disciplinas", value: "disciplines", icon: LuBookOpen },
  { label: "Forms", value: "forms", icon: LuClipboardList },
  { label: "Avaliações", value: "evaluations", icon: LuStar },
  { label: "Relatórios", value: "reports", icon: LuChartBarBig },
];
