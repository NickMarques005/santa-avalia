import React from "react";
import styles from "./AdminDashboardPage.module.scss";
import { useUser } from "@/app/contexts/global/user/UserContext";
import AdminWelcomeSection from "./components/sections/AdminWelcomeSection";
import AdminInsightsWrapperSection from "./components/wrappers/AdminInsightsWrapperSection";
import AdminStatsSection from "./components/sections/AdminStatsSection";
import AdminUsersWrapperSection from "./components/wrappers/AdminUsersWrapperSection";
import AdminDashboardSkeleton from "./components/AdminDashboardSkeleton";
import { useInitialLoading } from "@/shared/hooks/loading/useInitialLoading";
import {
  useGetAdminDashboardStats,
  useGetAdminEvaluationsTimeline,
  useGetAdminEventsAttention,
  useGetAdminFormsOverview,
  useGetAdminProjectsOverview,
  useGetAdminReportsOverview,
  useGetAdminUserActivity,
} from "@/features/admin/services/dashboard/adminDashboard.api";
import { useGetLogSummary } from "@/features/admin/services/operations/adminLogs.api";
import { useGetSystemHealth } from "@/features/admin/services/operations/adminSystem.api";
import { useGetStorageOverview } from "@/features/admin/services/operations/adminStorage.api";

// Cada seção busca o próprio dado em /admin/dashboard/* (ou nas listagens do admin). Aqui as mesmas queries
// (mesma chave → mesmo cache) só seguram a primeira carga num skeleton da página inteira, para nenhum card
// montar com "—". As listas (usuários, relatórios, alertas) têm skeleton próprio.
const AdminDashboardPage: React.FC = () => {
  const { user } = useUser();

  const isInitialLoading = useInitialLoading(
    useGetAdminDashboardStats(),
    useGetAdminEvaluationsTimeline("last7days"),
    useGetAdminUserActivity("last7days"),
    useGetAdminFormsOverview(),
    useGetAdminProjectsOverview(),
    useGetAdminEventsAttention(),
    useGetAdminReportsOverview(),
    useGetLogSummary(),
    useGetSystemHealth(),
    useGetStorageOverview(),
  );

  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
        <AdminWelcomeSection adminName={user?.name ?? "Admin"} />
        {isInitialLoading ? (
          <AdminDashboardSkeleton />
        ) : (
          <>
            <AdminStatsSection />
            <AdminUsersWrapperSection />
            <AdminInsightsWrapperSection />
          </>
        )}
      </div>
    </section>
  );
};

export default AdminDashboardPage;
