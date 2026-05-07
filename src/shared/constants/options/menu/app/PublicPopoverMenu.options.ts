import MainPaths from "@/shared/constants/paths/mainPaths";
import { PublicMenuOption } from "@/shared/types/ui/menu/public-popover-menu.types";
import {
  LuBadgeInfo,
  LuCalendarDays,
  LuFolderOpen,
  LuUsersRound,
} from "react-icons/lu";

export const publicMenuOptions: PublicMenuOption[] = [
  {
    key: "public-events",
    label: "Eventos Públicos",
    icon: LuCalendarDays,
    path: MainPaths.EVENTS,
    description: "Eventos abertos ao público",
  },
  {
    key: "contributors",
    label: "Colaboradores",
    icon: LuUsersRound,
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
    icon: LuBadgeInfo,
    path: MainPaths.ABOUT,
    description: "Sobre o produto / organização",
  },
];

export default publicMenuOptions;
