import {
  LuUsers,
  LuCalendarDays,
  LuFileText,
  LuShieldAlert,
} from "react-icons/lu";
import { IconType } from "react-icons";
import { ADMIN_SYSTEM_LOGS_PATH, CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";

export interface AdminStatCard {
  id: string;
  title: string;
  value: number | string;
  label: string;
  detail: string;
  icon: IconType;
  variant: "blue" | "default";
  actionLabel: string;
  actionLink: string;
}

export const ADMIN_STAT_CARDS: AdminStatCard[] = [
  {
    id: "users",
    title: "Usuários",
    value: 147,
    label: "cadastrados",
    detail: "5 novos nos últimos 7 dias",
    icon: LuUsers,
    variant: "blue",
    actionLabel: "Gerenciar usuários",
    actionLink: CompleteAdminPaths.MANAGE_USERS,
  },
  {
    id: "events",
    title: "Eventos",
    value: 12,
    label: "no sistema",
    detail: "1 em andamento · 2 futuros",
    icon: LuCalendarDays,
    variant: "default",
    actionLabel: "Ver eventos",
    actionLink: CompleteAdminPaths.MANAGE_EVENTS,
  },
  {
    id: "reports",
    title: "Relatórios",
    value: 2,
    label: "exportados",
    detail: "De 5 relatórios gerados",
    icon: LuFileText,
    variant: "default",
    actionLabel: "Revisar relatórios",
    actionLink: CompleteAdminPaths.MANAGE_REPORTS,
  },
  {
    id: "logs",
    title: "Alertas",
    value: 1,
    label: "warn / error hoje",
    detail: "1 warn · 1 error nas últimas 24h",
    icon: LuShieldAlert,
    variant: "default",
    actionLabel: "Ver logs",
    actionLink: ADMIN_SYSTEM_LOGS_PATH,
  },
];

export const ADMIN_WELCOME_GREETING = (hour: number): string => {
  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
};
