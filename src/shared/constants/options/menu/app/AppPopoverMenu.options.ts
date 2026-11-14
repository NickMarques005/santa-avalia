import { CompleteAppPaths } from "@/shared/constants/paths/app/appPaths";
import MainPaths from "@/shared/constants/paths/mainPaths";
import { AppMenuSection } from "@/shared/types/ui/menu/app-popover-menu.types";

import {
  LuHouse,
  LuLaptop,
  LuCalendarDays,
  LuStar,
  LuUsers,
  LuFolderOpen,
  LuInfo,
  LuGlobe,
} from "react-icons/lu";
import {
  TbForms,
  TbShield,
} from "react-icons/tb";

export const appMenuOptionSections: AppMenuSection[] = [
  {
    id: "app",
    title: "App",
    items: [
      {
        key: "home",
        label: "Home",
        icon: LuHouse,
        path: CompleteAppPaths.HOME,
        description: "Visão geral e seção inicial",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        key: "desktop",
        label: "Área de Trabalho",
        icon: LuLaptop,
        path: CompleteAppPaths.DESKTOP,
        description: "Seus eventos, formulários e relatórios",
        allowedRoles: ["avaliador", "administrador", "gerente"],
        adminAreaOnly: true,
      },
      {
        key: "admin",
        label: "Admin",
        icon: TbShield,
        path: CompleteAppPaths.ADMIN,
        description: "Área de administração",
        allowedRoles: ["administrador"],
      },
      {
        key: "events",
        label: "Eventos",
        icon: LuCalendarDays,
        path: CompleteAppPaths.EVENTS,
        description: "Explorar todos os eventos da plataforma",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        key: "form-builder",
        label: "Form Builder",
        icon: TbForms,
        path: CompleteAppPaths.FORM_BUILDER,
        description: "Criar e editar formulários",
        allowedRoles: ["administrador", "gerente"],
      },
      {
        key: "evaluations",
        label: "Avaliações",
        icon: LuStar,
        path: CompleteAppPaths.EVALUATIONS,
        description: "Minhas avaliações e resultados",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
    ],
  },
  {
    id: "public",
    title: "Público",
    items: [
      {
        key: "public-events",
        label: "Eventos Públicos",
        icon: LuGlobe,
        path: MainPaths.EVENTS,
        description: "Eventos abertos ao público",
      },
      {
        key: "contributors",
        label: "Colaboradores",
        icon: LuUsers,
        path: MainPaths.COLLABORATORS,
        description: "Equipe e contribuições",
      },
      {
        key: "projects",
        label: "Projetos",
        icon: LuFolderOpen,
        path: MainPaths.PROJECTS,
        description: "Projetos em destaque",
      },
      {
        key: "about",
        label: "Sobre",
        icon: LuInfo,
        path: MainPaths.ABOUT,
        description: "Sobre o produto / organização",
      },
    ],
  },
];

export default appMenuOptionSections;