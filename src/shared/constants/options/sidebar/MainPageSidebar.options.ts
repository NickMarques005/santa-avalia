import { SidebarStructure } from "@/shared/types/components/sidebar.types";
import MainPaths from "../../paths/mainPaths";

export const mainPageSidebarOptions: SidebarStructure[] = [
  {
    items: [
      {
        label: "Eventos",
        path: `${MainPaths.EVENTS}`,
        icon: "BiSolidCalendarStar",
      },
      {
        label: "Colaboradores",
        path: `${MainPaths.COLLABORATORS}`,
        icon: "HiUsers",
      },
      {
        label: "Projetos",
        path: `${MainPaths.PROJECTS}`,
        icon: "HiFolderOpen",
      },
      {
        label: "Sobre",
        path: `${MainPaths.ABOUT}`,
        icon: "BiSolidInfoCircle",
      }
    ],
  },
];