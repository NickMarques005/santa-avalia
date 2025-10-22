// src/shared/constants/options/sidebar/desktopSidebar.options.ts
import {
  SidebarSettingsStructure,
  SidebarStructure,
} from "@/shared/types/components/sidebar.types";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { CompleteSettingsPaths } from "../../paths/app/settings/settingsPaths";

export const desktopSidebarOptions: SidebarStructure[] = [
  {
    title: "Área Pessoal",
    items: [
      {
        label: "Meus Eventos",
        path: `${CompleteDesktopPaths.WORKSPACE_MY_EVENTS}`,
        icon: "FaCalendarDay",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Minhas Avaliações",
        path: `${CompleteDesktopPaths.WORKSPACE_MY_EVALUATIONS}`,
        icon: "FaStar",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Formulários",
        path: `${CompleteDesktopPaths.WORKSPACE_MY_FORMS}`,
        icon: "HiDocumentText",
        allowedRoles: ["administrador", "gerente"],
      },
    ],
  },

  {
    title: "Biblioteca",
    items: [
      {
        label: "Templates",
        path: `${CompleteDesktopPaths.LIBRARY_TEMPLATES}`,
        icon: "FaCopy",
        allowedRoles: ["administrador", "gerente"],
      },
      {
        label: "Relatórios",
        path: `${CompleteDesktopPaths.LIBRARY_REPORTS}`,
        icon: "FaChartSimple",
        allowedRoles: ["administrador", "gerente"],
      },
      {
        label: "Arquivos",
        path: `${CompleteDesktopPaths.LIBRARY_FILES}`,
        icon: "FaFileZipper",
        allowedRoles: ["administrador", "gerente"],
      },
    ],
  },

  {
    title: "Atividades",
    items: [
      {
        label: "Minhas Atividades",
        path: `${CompleteDesktopPaths.ACTIVITIES_MY_ACTIVITIES}`,
        icon: "FaListCheck",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        label: "Tarefas",
        path: `${CompleteDesktopPaths.ACTIVITIES_TASKS}`,
        icon: "MdTaskAlt",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
    ],
  },
];

export const desktopSidebarSettingsOptions: SidebarSettingsStructure[] = [
  {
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
    ],
  },
  {
    items: [
      {
        label: "Configurações",
        path: `${CompleteSettingsPaths.ROOT}`,
        icon: "RiSettingsFill",
      },
      {
        label: "Explorar",
        isPressable: true,
        icon: "MdLayers",
        iconActive: "BiSolidLayer",
        key: "app"
      },
      { isAccount: true, key: "account" },
    ],
  },
];