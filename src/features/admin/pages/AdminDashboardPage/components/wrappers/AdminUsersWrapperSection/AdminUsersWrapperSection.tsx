import React from "react";
import DashboardGrid from "@/shared/components/layout/dashboard/DashboardGrid";
import DashboardGridItem from "@/shared/components/layout/dashboard/DashboardGridItem";
import UserActivitySection from "../../sections/UserActivitySection";
import AdminUsersSection from "../../sections/AdminUsersSection";
import styles from "./AdminUsersWrapperSection.module.scss";
import EvaluationActivitySection from "../../sections/EvaluationActivitySection";
import AdminEventsAttentionSection from "../../sections/AdminEventsAttentionSection";
import ProjectsOverviewSection from "../../sections/ProjectsOverviewSection";
import FormsOverviewSection from "../../sections/FormsOverviewSection";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const AdminUsersWrapperSection: React.FC = () => {
  const { isTabletLargeDown } = useResponsive();

  return (
    <DashboardGrid columns="1fr 1.2fr" gap="md" className={styles.outerGrid}>
      <DashboardGrid
        rows={isTabletLargeDown ? "1fr 0.8fr": "1fr 0.5fr"}
        className={styles.leftCol}
      >
        <DashboardGridItem>
          <AdminUsersSection />
        </DashboardGridItem>
        <DashboardGridItem>
          <EvaluationActivitySection />
        </DashboardGridItem>
      </DashboardGrid>

      <DashboardGrid
        rows="minmax(0, 1fr) minmax(0, 0.5fr) minmax(0, 0.5fr)"
        className={styles.rightCol}
      >
        <DashboardGridItem>
          <UserActivitySection />
        </DashboardGridItem>
        <DashboardGrid columns="1fr 1fr" gap="md" className={styles.miniRow}>
          <DashboardGridItem>
            <FormsOverviewSection />
          </DashboardGridItem>
          <DashboardGridItem>
            <ProjectsOverviewSection />
          </DashboardGridItem>
        </DashboardGrid>
        <DashboardGridItem>
          <AdminEventsAttentionSection />
        </DashboardGridItem>
      </DashboardGrid>
    </DashboardGrid>
  );
};

export default AdminUsersWrapperSection;
