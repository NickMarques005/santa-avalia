import { useGetAdminEventsAttention } from "@/features/admin/services/dashboard/adminDashboard.api";

/** Eventos que precisam de atenção, já ordenados por urgência no backend (`GET /admin/dashboard/events-attention`). */
export function useAdminEventsBehavior() {
  const { data, isLoading } = useGetAdminEventsAttention();
  return { events: data?.data ?? [], isLoading };
}
