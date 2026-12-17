import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { TimelinePeriodKey } from "@/shared/types/common/period/period.types";
import type { ReportOverviewData } from "@/features/reports/types/report-overview.types";
import type {
  AdminAttentionEvent,
  AdminDashboardStats,
  AdminEvaluationsTimeline,
  AdminFormsOverview,
  AdminProjectsOverview,
  AdminUserActivity,
} from "@/features/admin/types/adminDashboard.types";

export const ADMIN_DASHBOARD_QUERY_KEY = ["admin", "dashboard"] as const;

// Painel é leitura de visão geral: 1 min de cache basta e evita rebuscar a cada troca de aba.
const OPTIONS = { staleTime: 60_000, refetchOnWindowFocus: false } as const;

const useDashboardQuery = <T>(key: string, endpoint: string, queryParams?: Record<string, string>) =>
  useRequestQuery<Response<T>>(
    [...ADMIN_DASHBOARD_QUERY_KEY, key, queryParams ?? {}],
    { endpoint, method: "GET", queryParams },
    OPTIONS,
  );

export const useGetAdminDashboardStats = () =>
  useDashboardQuery<AdminDashboardStats>("stats", ADMIN_ENDPOINTS.GET_DASHBOARD_STATS);

export const useGetAdminEvaluationsTimeline = (period: TimelinePeriodKey) =>
  useDashboardQuery<AdminEvaluationsTimeline>("evaluations-timeline", ADMIN_ENDPOINTS.GET_DASHBOARD_EVALUATIONS_TIMELINE, { period });

export const useGetAdminUserActivity = (period: TimelinePeriodKey) =>
  useDashboardQuery<AdminUserActivity>("user-activity", ADMIN_ENDPOINTS.GET_DASHBOARD_USER_ACTIVITY, { period });

export const useGetAdminFormsOverview = () =>
  useDashboardQuery<AdminFormsOverview>("forms-overview", ADMIN_ENDPOINTS.GET_DASHBOARD_FORMS_OVERVIEW);

export const useGetAdminProjectsOverview = () =>
  useDashboardQuery<AdminProjectsOverview>("projects-overview", ADMIN_ENDPOINTS.GET_DASHBOARD_PROJECTS_OVERVIEW);

export const useGetAdminEventsAttention = () =>
  useDashboardQuery<AdminAttentionEvent[]>("events-attention", ADMIN_ENDPOINTS.GET_DASHBOARD_EVENTS_ATTENTION);

export const useGetAdminReportsOverview = () =>
  useDashboardQuery<ReportOverviewData>("reports-overview", ADMIN_ENDPOINTS.GET_DASHBOARD_REPORTS_OVERVIEW);
