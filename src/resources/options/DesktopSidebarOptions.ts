import { SidebarStructure } from "@/types/components/SIdeBarTypes";

export const desktopSidebarOptions: SidebarStructure[] = [
    {
        title: "Dashboard",
        icon: "FaTachographDigital",
        items: [
            { label: "Visão Geral", path: "/desktop/dashboard/visao-geral", icon: "FaChartPie" },
            { label: "Eventos Pendentes", path: "/desktop/dashboard/eventos-pendentes", icon: "FaClock" },
        ],
    },
    {
        title: "Eventos",
        icon: "FaCalendarCheck",
        items: [
            { label: "Meus Eventos", path: "/desktop/eventos/meus-eventos", icon: "FaCalendarDay" },
            { label: "Minhas Avaliações", path: "/desktop/eventos/minhas-avaliacoes", icon: "FaStar" },
            { label: "Formulários", path: "/desktop/eventos/formularios", icon: "FaWpforms" },
        ],
    },
    {
        title: "Notificações",
        icon: "FaBell",
        items: [
            { label: "Avisos Importantes", path: "/desktop/notificacoes/avisos-importantes", icon: "FaRegBell" },
        ],
    },
    {
        title: "Administração",
        icon: "FaUserShield",
        items: [
            { label: "Gerenciar Usuários", path: "/desktop/admin/gerenciar-usuarios", icon: "FaUsersGear" },
        ],
    },
];