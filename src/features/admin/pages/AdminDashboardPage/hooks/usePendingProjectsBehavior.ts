import { useGetAdminPendingProjects } from "@/features/admin/services/dashboard/adminDashboard.api";
import type { AdminPendingProjects } from "@/features/admin/types/adminDashboard.types";

export type PendingProjectsData = AdminPendingProjects;

/** Projetos de eventos em andamento sem nenhuma avaliação iniciada (`GET /admin/dashboard/pending-projects`). */
export function usePendingProjectsBehavior() {
  const { data, isLoading } = useGetAdminPendingProjects();
  return { data: data?.data ?? null, isLoading };
}
