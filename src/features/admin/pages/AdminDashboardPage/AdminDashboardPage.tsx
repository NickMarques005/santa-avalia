import React from "react";
import styles from "./AdminDashboardPage.module.scss";
import { useUser } from "@/app/contexts/global/user/UserContext";
import AdminWelcomeSection from "./components/sections/AdminWelcomeSection";
import AdminInsightsWrapperSection from "./components/wrappers/AdminInsightsWrapperSection";
import { mockAdminLogs } from "@/shared/mocks/adminLogsMock";
import { mockAdminReports } from "@/shared/mocks/adminReportMockData";
import { mockAdminUsers } from "@/shared/mocks/adminUsersMockData";
import { mockAdminEvents } from "@/shared/mocks/adminEventsMockData";
import AdminStatsSection from "./components/sections/AdminStatsSection";
import AdminUsersWrapperSection from "./components/wrappers/AdminUsersWrapperSection";

const AdminDashboardPage: React.FC = () => {
  const { user } = useUser();

  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
        {/* Boas-vindas */}
        <AdminWelcomeSection adminName={user?.name ?? "Admin"} />

        {/* Stat cards*/}
        <AdminStatsSection
          totalUsers={mockAdminUsers.length}
          totalEvents={mockAdminEvents.length}
          exportedReports={
            mockAdminReports.filter((r) => r.lastDownloadedAt != null).length
          }
          alertCount={
            mockAdminLogs.filter(
              (l) => l.level === "warn" || l.level === "error",
            ).length
          }
        />

        <AdminUsersWrapperSection users={mockAdminUsers} />

        <AdminInsightsWrapperSection
          logs={mockAdminLogs}
          reports={mockAdminReports}
        />
      </div>
    </section>
  );
};

export default AdminDashboardPage;
