import MainPaths from "@/shared/constants/paths/mainPaths";
import { PublicMenuOption } from "@/shared/types/ui/menu/public-popover-menu.types";

/**
 * Opções públicas do menu "Público".
 */
export const publicMenuOptions: PublicMenuOption[] = [
  {
    key: "public-events",
    label: "Eventos Públicos",
    icon: "FaCalendarDay",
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
];

export default publicMenuOptions;
