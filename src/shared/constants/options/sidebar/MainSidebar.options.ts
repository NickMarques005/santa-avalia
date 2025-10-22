import { SidebarStructure } from "@/shared/types/components/sidebar.types";
import { CompleteAppPaths } from "../../paths/app/appPaths";

export const mainSidebarOptions: SidebarStructure[] = [
  {
    title: "App",
    items: [
      {
        label: "Home",
        path: `${CompleteAppPaths.HOME}`,
        icon: "GoHomeFill",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Área de Trabalho",
        path: `${CompleteAppPaths.DESKTOP}`,
        icon: "FaLaptop",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Eventos",
        path: `${CompleteAppPaths.EVENTS}`,
        icon: "FaCalendar",
        allowedRoles: ["administrador", "gerente", "avaliador"],
      },
      {
        label: "Form Builder",
        path: `${CompleteAppPaths.FORM_BUILDER}`,
        icon: "FaPenRuler",
        allowedRoles: ["administrador", "gerente"],
      },
      {
        label: "Avaliações",
        path: `${CompleteAppPaths.EVALUATIONS}`,
        icon: "FaStar",
        allowedRoles: ["administrador", "gerente", "avaliador"],
      },
    ],
  },
];