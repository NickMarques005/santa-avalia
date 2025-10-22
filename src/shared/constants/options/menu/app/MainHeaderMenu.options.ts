import { MenuTabOption } from "@/shared/components/tab/MenuTabBar/types";

export type MainHeaderOptionKey = "events" | "collaborators" | "projects" | "about";

export const mainHeaderOptions: MenuTabOption<MainHeaderOptionKey>[] = [
  { key: "events", name: "Eventos", icon: "BiCalendarStar", iconActive: "BiSolidCalendarStar" },
  { key: "collaborators", name: "Colaboradores", icon: "HiOutlineUsers", iconActive: "HiUsers" },
  { key: "projects", name: "Projetos", icon: "HiOutlineFolder", iconActive: "HiFolderOpen" },
  { key: "about", name: "Sobre", icon: "BiInfoCircle", iconActive: "BiSolidInfoCircle" },
];