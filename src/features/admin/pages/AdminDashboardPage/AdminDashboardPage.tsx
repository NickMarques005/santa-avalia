import React from "react";
import styles from "./AdminDashboardPage.module.scss";
import { useUser } from "@/app/contexts/global/user/UserContext";
import AdminWelcomeSection from "./components/sections/AdminWelcomeSection";
import AdminInsightsWrapperSection from "./components/wrappers/AdminInsightsWrapperSection";
import AdminStatsSection from "./components/sections/AdminStatsSection";
import AdminUsersWrapperSection from "./components/wrappers/AdminUsersWrapperSection";

// Cada seção busca o próprio dado em /admin/dashboard/* (ou nas listagens do admin) e carrega de forma independente.
const AdminDashboardPage: React.FC = () => {
  const { user } = useUser();

  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
        <AdminWelcomeSection adminName={user?.name ?? "Admin"} />
        <AdminStatsSection />
        <AdminUsersWrapperSection />
        <AdminInsightsWrapperSection />
      </div>
    </section>
  );
};

export default AdminDashboardPage;
