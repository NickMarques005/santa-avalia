import {
  SidebarSettingsStructure,
  SidebarStructure,
} from "@/shared/types/components/sidebar.types";
import { CompleteAppPaths } from "../../paths/app/appPaths";
import { GoHome, GoHomeFill } from "react-icons/go";
import { FaLaptop, FaRegComments } from "react-icons/fa";
import {
  FaCalendarDay,
  FaComments,
  FaRegCalendar,
  FaRegStar,
  FaShieldHalved,
  FaStar,
} from "react-icons/fa6";
import {
  RiEarthFill,
  RiEarthLine,
  RiSettingsFill,
  RiSettingsLine,
} from "react-icons/ri";
import { TbBell, TbBellRingingFilled } from "react-icons/tb";
import { BsPencil, BsPencilFill } from "react-icons/bs";

export const appSidebarOptions: SidebarStructure[] = [
  {
    items: [
      {
        label: "Home",
        path: CompleteAppPaths.HOME,
        icon: GoHome,
        iconActive: GoHomeFill,
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Área de Trabalho",
        path: CompleteAppPaths.DESKTOP,
        icon: FaLaptop,
        iconActive: FaLaptop,
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Admin",
        path: CompleteAppPaths.ADMIN,
        icon: FaShieldHalved,
        iconActive: FaShieldHalved,
        allowedRoles: ["administrador"],
      },
      {
        label: "Eventos",
        path: CompleteAppPaths.EVENTS,
        icon: FaRegCalendar,
        iconActive: FaCalendarDay,
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Form Builder",
        path: CompleteAppPaths.FORM_BUILDER,
        icon: BsPencil,
        iconActive: BsPencilFill,
        allowedRoles: ["administrador", "gerente"],
      },
      {
        label: "Avaliações",
        path: CompleteAppPaths.EVALUATIONS,
        icon: FaRegStar,
        iconActive: FaStar,
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Config",
        path: CompleteAppPaths.SETTINGS,
        icon: RiSettingsLine,
        iconActive: RiSettingsFill,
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
        icon: FaRegComments,
        iconActive: FaComments,
        key: "chat",
        iconSize: 24,
      },
      {
        label: "Notificações",
        isPressable: true,
        icon: TbBell,
        iconActive: TbBellRingingFilled,
        key: "notifications",
        iconSize: 24,
      },
      {
        label: "Público",
        isPressable: true,
        icon: RiEarthLine,
        iconActive: RiEarthFill,
        key: "public",
        iconSize: 24,
      },
      {
        isAccount: true,
        key: "account",
      },
    ],
  },
];
