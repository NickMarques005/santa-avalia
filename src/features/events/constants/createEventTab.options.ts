import { TabOption } from "@/shared/types/components/tab.types";
import { LuBookOpen, LuInfo, LuUsersRound } from "react-icons/lu";
import { MdOutlineFolder, MdOutlineSettings } from "react-icons/md";
export type CreateEventTabType = "general" | "projects" | "disciplines" | "members" | "settings";

export const createEventTabOptions: TabOption<CreateEventTabType>[] = [{
  label: "Informações Gerais",
  value: "general",
  icon: LuInfo
}, {
  label: "Projetos",
  value: "projects",
  icon: MdOutlineFolder
}, {
  label: "Disciplinas",
  value: "disciplines",
  icon: LuBookOpen
}, {
  label: "Membros",
  value: "members",
  icon: LuUsersRound
}, {
  label: "Configurações",
  value: "settings",
  icon: MdOutlineSettings
}];