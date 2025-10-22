import { CompleteAppPaths } from "@/shared/constants/paths/app/appPaths";
import MainPaths from "@/shared/constants/paths/mainPaths";
import { AppMenuSection } from "@/shared/types/ui/menu/app-popover-menu.types";

/**
 * Estrutura de seções do App Menu.
 * - seção "app" = rotas internas/authenticated (Área de Trabalho / Eventos / Form Builder / Avaliações)
 * - seção "public" = rotas públicas (Eventos Públicos, Colaboradores, Projetos, Sobre)
 */
export const appMenuOptionSections: AppMenuSection[] = [
  {
    id: "app",
    title: "App",
    items: [
      {
        key: "home",
        label: "Home",
        icon: "GoHomeFill",
        path: CompleteAppPaths.HOME,
        description: "Visão geral e Seção Inicial",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        key: "events",
        label: "Eventos",
        icon: "FaCalendarDay",
        path: CompleteAppPaths.EVENTS,
        description: "Meus eventos e calendário",
        allowedRoles: ["avaliador", "administrador", "gerente"],
      },
      {
        key: "form-builder",
        label: "Form Builder",
        icon: "MdBuild", // sugestão mais genérica que FaWpforms
        path: CompleteAppPaths.FORM_BUILDER,
        description: "Criar e editar formulários",
        allowedRoles: ["administrador", "gerente"],
      },
      {
        key: "evaluations",
        label: "Avaliações",
        icon: "FaStar",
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
        icon: "MdOutlinePublic",
        path: MainPaths.EVENTS,
        description: "Eventos abertos ao público",
      },
      {
        key: "contributors",
        label: "Colaboradores",
        icon: "FaUsers",
        path: MainPaths.COLLABORATORS,
        description: "Equipe e contribuições",
      },
      {
        key: "projects",
        label: "Projetos",
        icon: "FaFolderOpen",
        path: MainPaths.PROJECTS,
        description: "Projetos em destaque",
      },
      {
        key: "about",
        label: "Sobre",
        icon: "FaCircleInfo",
        path: MainPaths.ABOUT,
        description: "Sobre o produto / organização",
      },
    ],
  },
];

export default appMenuOptionSections;