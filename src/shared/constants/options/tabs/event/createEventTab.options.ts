import { TabOption } from "@/shared/components/tab/BaseTabsBar/types";

export type CreateEventTabType = "general" | "projects" | "disciplines" | "members" | "settings";

export const createEventTabOptions: TabOption<CreateEventTabType>[] = [
  { label: "Informações Gerais", value: "general", iconName: "LuInfo" },
  { label: "Projetos", value: "projects", iconName: "MdOutlineFolder" },
  { label: "Disciplinas", value: "disciplines", iconName: "LuBookOpen" },
  { label: "Membros", value: "members", iconName: "LuUsersRound" },
  { label: "Configurações", value: "settings", iconName: "MdOutlineSettings" },
];