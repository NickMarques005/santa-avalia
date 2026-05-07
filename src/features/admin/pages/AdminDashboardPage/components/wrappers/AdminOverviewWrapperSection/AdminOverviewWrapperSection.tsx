import React from "react";
import DashboardGrid from "@/shared/components/layout/dashboard/DashboardGrid";
import DashboardGridItem from "@/shared/components/layout/dashboard/DashboardGridItem";
import styles from "./AdminOverviewWrapperSection.module.scss";
import AdminUsersSection from "../../sections/AdminUsersSection";
import AdminEventsSection from "../../sections/AdminEventsAttentionSection";
import { AdminOverviewWrapperSectionProps } from "./types";

const AdminOverviewWrapperSection: React.FC<AdminOverviewWrapperSectionProps> = ({
    users,
    events,
    onViewAllUsers,
    onViewAllEvents,
    onForceEventAction,
}) => {
    return (
        <DashboardGrid columns="1fr 1fr" gap="md" className={styles.grid}>
            <DashboardGridItem className={styles.cell}>
                <AdminUsersSection
                    users={users}
                    onViewAll={onViewAllUsers}
                />
            </DashboardGridItem>

            <DashboardGridItem className={styles.cell}>
                <AdminEventsSection
                    events={events}
                    onViewAll={onViewAllEvents}
                    onForceAction={onForceEventAction}
                />
            </DashboardGridItem>
        </DashboardGrid>
    );
};

export default AdminOverviewWrapperSection;