import React, { useMemo } from "react";
import DashboardGrid from "@/shared/components/layout/dashboard/DashboardGrid";
import DashboardGridItem from "@/shared/components/layout/dashboard/DashboardGridItem";
import ActivityFeedSection from "../../sections/ActivityFeedSection";
import ChecklistSection from "../../sections/ChecklistSection";
import TaskProgressSection from "../../sections/TaskProgressSection";
import NotificationSection from "../../sections/NotificationSection";
import { mockNotifications } from "@/shared/mocks/notificationMockData";
import { assignedTasksMock } from "@/shared/mocks/assignedTasksMockData";
import { useGetMyActivities } from "@/features/activities/services/useGetMyActivities.api";
import type { ActivityFeedItem } from "../../sections/ActivityFeedSection/components/ActivityFeedCard/ActivityFeedCard";
import styles from "./ActivityEngagementWrapperSection.module.scss";

const ActivityEngagementWrapperSection: React.FC = () => {
    const { data } = useGetMyActivities({ limit: 5 });

    // Teaser simples: sem resolver o alvo de navegação por tipo de recurso
    // (já existe corretamente em useEventActivityResourceNavigation/
    // useMyActivityResourceNavigation — duplicar isso aqui é escopo maior do
    // que esse card precisa). entity fica omitido, item não clicável.
    const feedItems: ActivityFeedItem[] = useMemo(
        () =>
            (data?.data ?? []).map((activity) => ({
                id: activity.id,
                message: activity.message,
                createdAt: activity.createdAt,
            })),
        [data],
    );

    return (
        <DashboardGrid columns="1fr 2fr" gap="md" className={styles.outerGrid}>

            {/* Coluna esquerda — feed de atividades */}
            <DashboardGridItem className={styles.feedCell}>
                <ActivityFeedSection items={feedItems} />
            </DashboardGridItem>

            {/* Coluna direita — tarefas + notificações */}
            <DashboardGridItem className={styles.rightCell}>
                <DashboardGrid rows="1fr 1.25fr" gap="md" className={styles.rightGrid}>
                    {/* Linha 1: Checklist + Progress lado a lado */}
                    <DashboardGridItem className={styles.tasksCell}>
                        <DashboardGrid columns="1.3fr 1fr" gap="md" className={styles.tasksGrid}>
                            <DashboardGridItem className={styles.checklistCell}>
                                <ChecklistSection tasks={assignedTasksMock} />
                            </DashboardGridItem>
                            <DashboardGridItem className={styles.progressCell}>
                                <TaskProgressSection tasks={assignedTasksMock} />
                            </DashboardGridItem>
                        </DashboardGrid>
                    </DashboardGridItem>

                    {/* Linha 2: Notificações */}
                    <DashboardGridItem className={styles.notifyCell}>
                        <NotificationSection notifications={mockNotifications} />
                    </DashboardGridItem>

                </DashboardGrid>
            </DashboardGridItem>

        </DashboardGrid>
    );
};

export default ActivityEngagementWrapperSection;