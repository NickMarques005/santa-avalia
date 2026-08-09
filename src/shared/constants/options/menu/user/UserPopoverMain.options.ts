import { UserMainOption } from "@/shared/types/ui/menu/user-main-menu.types";
import {
  LuHouse,
  LuCircleUserRound,
  LuCalendarDays,
  LuStar,
  LuShieldCheck,
  LuSettings,
  LuLogOut,
} from "react-icons/lu";

export const userMainOptions: UserMainOption[] = [
  {
    name: "Home",
    icon: LuHouse,
    key: "home",
  },
  {
    name: "Ver Perfil",
    icon: LuCircleUserRound,
    key: "profile",
  },
  {
    name: "Meus Eventos",
    icon: LuCalendarDays,
    key: "my-events",
  },
  {
    name: "Minhas Avaliações",
    icon: LuStar,
    key: "my-evaluations",
  },
  {
    name: "Admin",
    icon: LuShieldCheck,
    key: "admin",
    allowedRoles: ["administrador"],
  },
  {
    name: "Configurações",
    icon: LuSettings,
    key: "settings",
  },
  {
    name: "Sair",
    icon: LuLogOut,
    key: "logout",
  },
];
