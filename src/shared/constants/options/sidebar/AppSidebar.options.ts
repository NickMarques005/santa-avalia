import {
  SidebarSettingsStructure,
  SidebarStructure,
} from "@/shared/types/components/sidebar.types";
import { CompleteAppPaths } from "../../paths/app/appPaths";

export const appSidebarOptions: SidebarStructure[] = [
  {
    items: [
      {
        label: "Home",
        path: CompleteAppPaths.HOME,
        icon: "GoHome",
        iconActive: "GoHomeFill",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Área de Trabalho",
        path: CompleteAppPaths.DESKTOP,
        icon: "FaLaptop",
        iconActive: "FaLaptop",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Eventos",
        path: CompleteAppPaths.EVENTS,
        icon: "FaRegCalendar",
        iconActive: "FaCalendarDay",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Form Builder",
        path: CompleteAppPaths.FORM_BUILDER,
        icon: "FaPen",
        iconActive: "FaPenRuler",
        allowedRoles: ["administrador", "gerente"],
      },
      {
        label: "Avaliações",
        path: CompleteAppPaths.EVALUATIONS,
        icon: "FaRegStar",
        iconActive: "FaStar",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Config",
        path: CompleteAppPaths.SETTINGS,
        icon: "RiSettingsLine",
        iconActive: "RiSettingsFill",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
    ],
  },
];

export const appSidebarToolsOptions: SidebarSettingsStructure[] = [
  {
    // conjunto principal com Chat + Conta juntos (como pediu)
    items: [
      {
        label: "Chat",
        isPressable: true,
        icon: "FaComments",
        iconActive: "RiChatAiFill",
        key: "chat",
      },
      {
        label: "Notificações",
        isPressable: true,
        icon: "TbBellFilled",
        iconActive: "TbBellRinging2Filled",
        key: "notifications",
      },
      {
        label: "Público",
        isPressable: true,
        icon: "RiEarthLine",
        iconActive: "RiEarthFill",
        key: "public",
      },
      { isAccount: true, key: "account" },
    ],
  },
];
