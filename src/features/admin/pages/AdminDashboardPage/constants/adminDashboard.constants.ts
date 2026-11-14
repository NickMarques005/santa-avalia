import {
  LuUsers,
  LuCalendarDays,
  LuFileText,
  LuShieldAlert,
} from "react-icons/lu";
import { IconType } from "react-icons";
import { ADMIN_SYSTEM_LOGS_PATH, CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";

import type { AdminDashboardStats } from "@/features/admin/types/adminDashboard.types";

export interface AdminStatCard {
  id: string;
  title: string;
  icon: IconType;
  variant: "blue" | "default";
  actionLabel: string;
  actionLink: string;
  /** Número, rótulo e detalhe do card a partir de `GET /admin/dashboard/stats`. */
  build: (stats: AdminDashboardStats) => { value: number; label: string; detail: string };
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const ADMIN_STAT_CARDS: AdminStatCard[] = [
  {
    id: "users",
    title: "Usuários",
    icon: LuUsers,
    variant: "blue",
    actionLabel: "Gerenciar usuários",
    actionLink: CompleteAdminPaths.MANAGE_USERS,
    build: ({ users }) => ({
      value: users.active,
      label: "ativos",
      detail: `${plural(users.newLast7Days, "novo", "novos")} nos últimos 7 dias`,
    }),
  },
  {
    id: "events",
    title: "Eventos",
    icon: LuCalendarDays,
    variant: "default",
    actionLabel: "Ver eventos",
    actionLink: CompleteAdminPaths.MANAGE_EVENTS,
    build: ({ events }) => ({
      value: events.inProgress,
      label: "em andamento",
      detail: `${plural(events.upcoming, "futuro", "futuros")} · ${events.total} no sistema`,
    }),
  },
  {
    id: "reports",
    title: "Relatórios",
    icon: LuFileText,
    variant: "default",
    actionLabel: "Revisar relatórios",
    actionLink: CompleteAdminPaths.MANAGE_REPORTS,
    build: ({ reports }) => ({
      value: reports.generatedLast30Days,
      label: "gerados em 30 dias",
      detail: `${plural(reports.exportedLast30Days, "exportado", "exportados")} no período`,
    }),
  },
  {
    id: "logs",
    title: "Alertas",
    icon: LuShieldAlert,
    variant: "default",
    actionLabel: "Ver logs",
    actionLink: ADMIN_SYSTEM_LOGS_PATH,
    build: ({ alerts }) => ({
      value: alerts.last24h,
      label: "avisos e erros (24h)",
      detail: `${plural(alerts.errors, "erro", "erros")} · ${plural(alerts.last24h - alerts.errors, "aviso", "avisos")}`,
    }),
  },
];

export const ADMIN_WELCOME_GREETING = (hour: number): string => {
  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
};
