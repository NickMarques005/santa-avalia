import React from "react";
import DashboardGrid from "@/shared/components/layout/dashboard/DashboardGrid";
import DashboardGridItem from "@/shared/components/layout/dashboard/DashboardGridItem";
import styles from "./AdminChartsWrapperSection.module.scss";
import EvaluationActivitySection from "../../sections/EvaluationActivitySection";
import AdminEventDistributionSection from "../../sections/AdminEventDistributionSection";
import { adminEventDistributionMock } from "@/shared/mocks/adminEventDistributionMockData";

const AdminChartsWrapperSection: React.FC = () => {
    return (
        <DashboardGrid
            columns="1fr 440px"
            gap="md"
            className={styles.grid}
        >
            <DashboardGridItem className={styles.activityCell}>
                <EvaluationActivitySection />
            </DashboardGridItem>

            <DashboardGridItem className={styles.distributionCell}>
                <AdminEventDistributionSection data={adminEventDistributionMock} />
            </DashboardGridItem>
        </DashboardGrid>
    );
};

export default AdminChartsWrapperSection;