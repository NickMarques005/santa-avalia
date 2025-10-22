import { UserMainOption } from "@/shared/types/ui/menu/user-main-menu.types";

export const userMainOptions: UserMainOption[] = [
    { name: "Home", icon: "HiHome", key: "home" },
    { name: "Ver Perfil", icon: "FaCircleUser", key: "profile" },
    { name: "Meus Eventos", icon: "FaCalendarDay", key: "my-events" },
    { name: "Minhas Avaliações", icon: "FaRegStarHalfStroke", key: "my-evaluations" },
    { name: "Configurações", icon: "FaGear", key: "settings" },
    { name: "Sair", icon: "FaArrowRightFromBracket", key: "logout" },
];