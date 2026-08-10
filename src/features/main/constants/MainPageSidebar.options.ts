import { SidebarStructure } from "@/shared/types/components/sidebar.types";
import MainPaths from "@/shared/constants/paths/mainPaths";
import { BiSolidCalendarStar, BiSolidInfoCircle } from "react-icons/bi";
import { HiFolderOpen, HiUsers } from "react-icons/hi2";

export const mainPageSidebarOptions: SidebarStructure[] = [
  {
    items: [
      {
        label: "Eventos",
        path: `${MainPaths.EVENTS}`,
        icon: BiSolidCalendarStar,
      },
      {
        label: "Colaboradores",
        path: `${MainPaths.COLLABORATORS}`,
        icon: HiUsers,
      },
      {
        label: "Projetos",
        path: `${MainPaths.PROJECTS}`,
        icon: HiFolderOpen,
      },
      {
        label: "Sobre",
        path: `${MainPaths.ABOUT}`,
        icon: BiSolidInfoCircle,
      },
    ],
  },
];
