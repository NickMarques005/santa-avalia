// src/shared/constants/options/tab/mainHeaderOptions.ts
import { MenuTabOption } from "@/shared/components/navigation/tab/MenuTabBar/types";
import MainPaths from "@/shared/constants/paths/mainPaths";
import {
  BiInfoCircle,
  BiSolidInfoCircle,
} from "react-icons/bi";
import {
  HiFolderOpen,
  HiOutlineFolder,
  HiOutlineUsers,
  HiUsers,
} from "react-icons/hi2";
import { RiCalendarEventLine, RiCalendarScheduleFill } from "react-icons/ri";

export type MainHeaderOptionKey =
  | "events"
  | "collaborators"
  | "projects"
  | "about";

export const mainHeaderOptions: MenuTabOption<MainHeaderOptionKey>[] = [
  {
    key: "events",
    name: "Eventos",
    icon: RiCalendarEventLine,
    iconActive: RiCalendarScheduleFill,
    path: MainPaths.EVENTS
  },
  {
    key: "collaborators",
    name: "Colaboradores",
    icon: HiOutlineUsers,
    iconActive: HiUsers,
    path: MainPaths.COLLABORATORS
  },
  {
    key: "projects",
    name: "Projetos",
    icon: HiOutlineFolder,
    iconActive: HiFolderOpen,
    path: MainPaths.PROJECTS
  },
  {
    key: "about",
    name: "Sobre",
    icon: BiInfoCircle,
    iconActive: BiSolidInfoCircle,
    path: MainPaths.ABOUT
  },
];