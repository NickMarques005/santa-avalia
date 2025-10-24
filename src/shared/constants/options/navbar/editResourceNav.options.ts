import { NavOption } from "@/shared/types/components/navbar.types";
import { RelativeResourcePaths } from "@/shared/constants/paths/app/event/currentEventResourcePaths";

export type EditResourceNavType = "projects" | "disciplines" | "evaluations" | "reports";

export const editResourceNavOptions: NavOption<EditResourceNavType>[] = [
  {
    label: "Projetos",
    value: "projects",
    iconName: "LuFolder",
    path: RelativeResourcePaths.PROJECTS,
  },
  {
    label: "Disciplinas",
    value: "disciplines",
    iconName: "LuBookMarked",
    path: RelativeResourcePaths.DISCIPLINES,
  },
  {
    label: "Avaliações",
    value: "evaluations",
    iconName: "LuClipboardPenLine",
    path: RelativeResourcePaths.EVALUATIONS,
  },
  {
    label: "Relatórios",
    value: "reports",
    iconName: "LuChartLine",
    path: RelativeResourcePaths.REPORTS,
  },
];