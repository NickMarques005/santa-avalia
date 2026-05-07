import { NavOption } from "@/shared/types/components/navbar.types";
import { RelativeResourcePaths } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import {
  LuBookMarked,
  LuChartLine,
  LuClipboardPenLine,
  LuFolder,
} from "react-icons/lu";
export type EditResourceNavType =
  | "projects"
  | "disciplines"
  | "evaluations"
  | "reports";

export const editResourceNavOptions: NavOption<EditResourceNavType>[] = [
  {
    label: "Projetos",
    value: "projects",
    icon: LuFolder,
    path: RelativeResourcePaths.PROJECTS,
  },
  {
    label: "Disciplinas",
    value: "disciplines",
    icon: LuBookMarked,
    path: RelativeResourcePaths.DISCIPLINES,
  },
  {
    label: "Avaliações",
    value: "evaluations",
    icon: LuClipboardPenLine,
    path: RelativeResourcePaths.EVALUATIONS,
  },
  {
    label: "Relatórios",
    value: "reports",
    icon: LuChartLine,
    path: RelativeResourcePaths.REPORTS,
  },
];
