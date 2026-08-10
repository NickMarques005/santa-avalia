import {
  SidebarSettingsStructure,
  SidebarStructure,
} from "@/shared/types/components/sidebar.types";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import { MdOutlineSpaceDashboard, MdSpaceDashboard } from "react-icons/md";
import { HiOutlineUsers, HiUsers } from "react-icons/hi2";
import {
  FaFileWaveform,
  FaRegFile,
} from "react-icons/fa6";
import { BiHistory } from "react-icons/bi";
import { RiCalendarScheduleFill, RiCalendarScheduleLine } from "react-icons/ri";
import { TbBell, TbBellRingingFilled } from "react-icons/tb";
import { IoLayers, IoLayersOutline } from "react-icons/io5";

export const adminSidebarOptions: SidebarStructure[] = [
  {
    items: [
      {
        label: "Painel",
        path: CompleteAdminPaths.DASHBOARD,
        icon: MdOutlineSpaceDashboard,
        iconActive: MdSpaceDashboard,
        allowedRoles: ["administrador"],
        iconSize: 24
      },
      {
        label: "Usuários",
        path: CompleteAdminPaths.MANAGE_USERS,
        icon: HiOutlineUsers,
        iconActive: HiUsers,
        allowedRoles: ["administrador"],
      },
      {
        label: "Eventos",
        path: CompleteAdminPaths.MANAGE_EVENTS,
        icon: RiCalendarScheduleLine,
        iconActive: RiCalendarScheduleFill,
        allowedRoles: ["administrador"],
        iconSize: 24
      },
      {
        label: "Relatórios",
        path: CompleteAdminPaths.EVALUATION_REPORTS,
        icon: FaRegFile,
        iconActive: FaFileWaveform,
        allowedRoles: ["administrador"],
      },
      {
        label: "Logs",
        path: CompleteAdminPaths.ACTIVITY_LOGS,
        icon: BiHistory,
        iconActive: BiHistory,
        allowedRoles: ["administrador"],
        iconSize: 24
      },
    ],
  },
];
export const adminSidebarToolsOptions: SidebarSettingsStructure[] = [
  {
    items: [
      {
        label: "Notificações",
        isPressable: true,
        icon: TbBell,
        iconActive: TbBellRingingFilled,
        key: "notifications",
        iconSize: 24
      },
      {
        label: "App",
        isPressable: true,
        icon: IoLayersOutline,
        iconActive: IoLayers,
        key: "app",
        iconSize: 24
      },
      {
        isAccount: true,
        key: "account",
      },
    ],
  },
];
