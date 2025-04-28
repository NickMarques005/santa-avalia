interface UserMainOption {
    name: string;
    icon: string;
    onClick: () => void;
}

export const userMainOptions: UserMainOption[] = [
    {
        name: "Área de Trabalho",
        icon: "FaHome",
        onClick: () => {
            console.log("Área de Trabalho");
        },
    },
    {
        name: "Meus Eventos",
        icon: "FaCalendarAlt",
        onClick: () => {
            console.log("Meus Eventos");
        },
    },
    {
        name: "Perfil",
        icon: "FaUserCircle",
        onClick: () => {
            console.log("Perfil");
        },
    },
    {
        name: "Sair",
        icon: "FaSignOutAlt",
        onClick: () => {
            console.log("Sair clicado");
        },
    },
];