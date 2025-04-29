import { SidebarSettingsStructure, SidebarStructure } from "@/types/components/SIdeBarTypes";
import { CompleteDesktopPaths } from "../paths/app/desktopPaths";
import { SettingsPaths } from "../paths/app/settingsPaths";

export const desktopSidebarOptions: SidebarStructure[] = [
    {
        title: "Dashboard",
        items: [
            { label: "Visão Geral", path: `${CompleteDesktopPaths.DASHBOARD_OVERVIEW}`, icon: "FaChartPie", allowedRoles: ["avaliador", "administrador", "gerente"] },           //Exemplo de Path que irá retornar: /app/desktop/dashboard/visão-geral
            { label: "Eventos Pendentes", path: `${CompleteDesktopPaths.DASHBOARD_PENDING_EVENTS}`, icon: "FaClock", allowedRoles: ["avaliador", "administrador", "gerente"] },
        ],
    },
    {
        title: "Eventos",
        items: [
            { label: "Meus Eventos", path: `${CompleteDesktopPaths.EVENTS_MY_EVENTS}`, icon: "FaCalendarDay", allowedRoles: ["avaliador", "administrador", "gerente"] },
            { label: "Minhas Avaliações", path: `${CompleteDesktopPaths.EVENTS_MY_EVALUATIONS}`, icon: "FaStar", allowedRoles: ["avaliador", "administrador", "gerente"] },
            { label: "Formulários", path: `${CompleteDesktopPaths.EVENTS_FORMS}`, icon: "FaWpforms", allowedRoles: ["administrador", "gerente"] },
        ],
    },
    {
        title: "Notificações",
        items: [
            { label: "Avisos Importantes", path: `${CompleteDesktopPaths.NOTIFICATIONS_IMPORTANT_NOTICES}`, icon: "FaRegBell", allowedRoles: ["avaliador", "administrador", "gerente"] },
        ],
    },
    {
        title: "Administração",
        items: [
            { label: "Gerenciar Usuários", path: `${CompleteDesktopPaths.ADMIN_MANAGE_USERS}`, icon: "FaUsersGear", allowedRoles: ["administrador"] },
        ],
    },
];

export const desktopSidebarSettingsOptions: SidebarSettingsStructure[] = [
    {
        items: [
            { label: "Configurações", path: SettingsPaths.ROOT, icon: "FaGear" },
            { isAccount: true },
        ],
    },
    {
        items: [
            { label: "Sair", isPressable: true, icon: "FaArrowRightFromBracket", key: "logout" },
            
        ],
    },
];