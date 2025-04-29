export type UserMainOptionKey = "desktop" | "my-events" | "settings" | "logout";

export interface UserMainOption {
    name: string;
    icon: string;
    key: UserMainOptionKey;
}

export const userMainOptions: UserMainOption[] = [
    { name: "Área de Trabalho", icon: "FaDesktop", key: "desktop" },
    { name: "Meus Eventos", icon: "FaCalendarDay", key: "my-events" },
    { name: "Configurações", icon: "FaGear", key: "settings" },
    { name: "Sair", icon: "FaArrowRightFromBracket", key: "logout" },
];