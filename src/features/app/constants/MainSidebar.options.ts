import { SidebarStructure } from "@/shared/types/components/sidebar.types";
import { CompleteAppPaths } from "@/shared/constants/paths/app/appPaths";
import {
  LuHouse,
  LuMonitorCheck,
  LuCalendarDays,
  LuClipboardPen,
  LuChartNoAxesCombined,
  LuShieldCheck,
} from "react-icons/lu";

export const mainSidebarOptions: SidebarStructure[] = [
  {
    title: "Plataforma",
    items: [
      {
        label: "Home",
        path: CompleteAppPaths.HOME,
        icon: LuHouse,
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Área de Trabalho",
        path: CompleteAppPaths.DESKTOP,
        icon: LuMonitorCheck,
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Eventos",
        path: CompleteAppPaths.EVENTS,
        icon: LuCalendarDays,
        allowedRoles: ["administrador", "gerente", "avaliador"],
      },
      {
        label: "Form Builder",
        path: CompleteAppPaths.FORM_BUILDER,
        icon: LuClipboardPen,
        allowedRoles: ["administrador", "gerente"],
      },
      {
        label: "Avaliações",
        path: CompleteAppPaths.EVALUATIONS,
        icon: LuChartNoAxesCombined,
        allowedRoles: ["administrador", "gerente", "avaliador"],
      },
      {
        label: "Admin",
        path: CompleteAppPaths.ADMIN,
        icon: LuShieldCheck,
        allowedRoles: ["administrador"],
      },
    ],
  },
];
