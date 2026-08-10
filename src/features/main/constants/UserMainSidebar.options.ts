import { SidebarStructure } from "@/shared/types/components/sidebar.types";
import { CompleteAppPaths } from "@/shared/constants/paths/app/appPaths";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { HiHome } from "react-icons/hi2";
import {
  FaArrowRightFromBracket,
  FaCalendarDay,
  FaCircleUser,
  FaGear,
  FaRegStarHalfStroke,
  FaShieldHalved,
} from "react-icons/fa6";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";

export const userMainSidebarOptions: SidebarStructure[] = [
  {
    items: [
      {
        label: "Home",
        path: CompleteAppPaths.HOME,
        icon: HiHome,
      },
      {
        label: "Ver Perfil",
        icon: FaCircleUser,
        key: "profile",
      },
      {
        label: "Meus Eventos",
        path: CompleteDesktopPaths.WORKSPACE_MY_EVENTS,
        icon: FaCalendarDay,
      },
      {
        label: "Minhas Avaliações",
        path: CompleteDesktopPaths.WORKSPACE_MY_EVALUATIONS,
        icon: FaRegStarHalfStroke,
      },
      {
        label: "Admin",
        path: CompleteAdminPaths.ROOT,
        icon: FaShieldHalved,
        allowedRoles: ["administrador"],
      },
      {
        label: "Configurações",
        path: CompleteAppPaths.SETTINGS,
        icon: FaGear,
      },
      {
        label: "Sair",
        icon: FaArrowRightFromBracket,
        key: "logout",
        isPressable: true,
      },
    ],
  },
];
