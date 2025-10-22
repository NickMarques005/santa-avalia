import { SidebarStructure } from "@/shared/types/components/sidebar.types";
import { CompleteAppPaths } from "../../paths/app/appPaths";
import { CompleteDesktopPaths } from "../../paths/app/desktop/desktopPaths";

export const userMainSidebarOptions: SidebarStructure[] = [
  {
    items: [
      {
        label: "Home",
        path: CompleteAppPaths.HOME,
        icon: "HiHome",
      },
      {
        label: "Ver Perfil",
        icon: "FaCircleUser",
        key: "profile"
      },
      {
        label: "Meus Eventos",
        path: CompleteDesktopPaths.WORKSPACE_MY_EVENTS,
        icon: "FaCalendarDay",
      },
      {
        label: "Minhas Avaliações",
        path: CompleteDesktopPaths.WORKSPACE_MY_EVALUATIONS,
        icon: "FaRegStarHalfStroke",
      },
      {
        label: "Configurações",
        path: CompleteAppPaths.SETTINGS,
        icon: "FaGear",
      },
      {
        label: "Sair",
        icon: "FaArrowRightFromBracket",
        key: "logout",
        isPressable: true,
      },
    ],
  },
];