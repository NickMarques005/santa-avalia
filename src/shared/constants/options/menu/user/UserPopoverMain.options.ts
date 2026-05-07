import { UserMainOption } from "@/shared/types/ui/menu/user-main-menu.types";
import { HiHome } from "react-icons/hi2";
import {
  FaArrowRightFromBracket,
  FaCalendarDay,
  FaCircleUser,
  FaGear,
  FaRegStarHalfStroke,
  FaUserShield,
} from "react-icons/fa6";

export const userMainOptions: UserMainOption[] = [
  {
    name: "Home",
    icon: HiHome,
    key: "home",
  },
  {
    name: "Ver Perfil",
    icon: FaCircleUser,
    key: "profile",
  },
  {
    name: "Meus Eventos",
    icon: FaCalendarDay,
    key: "my-events",
  },
  {
    name: "Minhas Avaliações",
    icon: FaRegStarHalfStroke,
    key: "my-evaluations",
  },
  {
    name: "Admin",
    icon: FaUserShield,
    key: "admin",
    allowedRoles: ["administrador"],
  },
  {
    name: "Configurações",
    icon: FaGear,
    key: "settings",
  },
  {
    name: "Sair",
    icon: FaArrowRightFromBracket,
    key: "logout",
  },
];
