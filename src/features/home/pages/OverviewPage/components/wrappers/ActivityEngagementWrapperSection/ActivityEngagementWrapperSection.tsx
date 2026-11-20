import React, { useMemo } from "react";
import DashboardGrid from "@/shared/components/layout/dashboard/DashboardGrid";
import DashboardGridItem from "@/shared/components/layout/dashboard/DashboardGridItem";
import ActivityFeedSection from "../../sections/ActivityFeedSection";
import ChecklistSection from "../../sections/ChecklistSection";
import TaskProgressSection from "../../sections/TaskProgressSection";
import PresentationsSection from "../../sections/PresentationsSection";
import { useGetMyActivities } from "@/features/activities/services/useGetMyActivities.api";
import { resolveActivityResourcePath } from "@/features/activities/helpers/eventActivityResourcePath.helpers";
import { useGetAssignedTasks } from "@/features/tasks/services/useGetAssignedTasks.api";
import type { ActivityFeedItem } from "../../sections/ActivityFeedSection/components/ActivityFeedCard/ActivityFeedCard";
import styles from "./ActivityEngagementWrapperSection.module.scss";

// Checklist do "período atual": abertas (inclui atrasadas) + concluídas nos últimos 7 dias.
const CHECKLIST_RECENT_DONE_DAYS = 7;
const CHECKLIST_LIMIT = 100;
// O feed rola dentro do card: dá para trazer bem mais que cabe na altura; o resto fica em "Ver todas".
const FEED_LIMIT = 20;

const ActivityEngagementWrapperSection: React.FC = () => {
    const { data } = useGetMyActivities({ limit: FEED_LIMIT });
    const { data: tasksPage, isLoading: isLoadingTasks } = useGetAssignedTasks({
        limit: CHECKLIST_LIMIT,
        recentDoneDays: CHECKLIST_RECENT_DONE_DAYS,
    });

    // Mesmo destino de "Abrir recurso" de Minhas Atividades.
    const feedItems: ActivityFeedItem[] = useMemo(
        () =>
            (data?.data ?? []).map((activity) => ({
                id: activity.id,
                message: activity.message,
                createdAt: activity.createdAt,
                iconType: activity.entity?.type,
                to: resolveActivityResourcePath(activity),
            })),
        [data],
    );

    // Abertas primeiro (por prazo, como vêm do back); concluídas no fim.
    const tasks = useMemo(() => {
        const items = tasksPage?.data ?? [];
        return [...items.filter((t) => !t.completed), ...items.filter((t) => t.completed)];
    }, [tasksPage]);
    // Nada aberto nem concluído na semana: o back manda as últimas concluídas → "tudo em dia", não zerado.
    const allDone = tasksPage?.meta?.fallback === "recentDone";

    return (
        <DashboardGrid columns="1fr 2fr" gap="md" className={styles.outerGrid}>

            {/* Coluna esquerda — feed de atividades */}
            <DashboardGridItem className={styles.feedCell}>
                <ActivityFeedSection items={feedItems} />
            </DashboardGridItem>

            {/* Coluna direita — tarefas + apresentações */}
            <DashboardGridItem className={styles.rightCell}>
                <DashboardGrid rows="310px auto" gap="md" className={styles.rightGrid}>
                    {/* Linha 1: Checklist + Progress lado a lado */}
                    <DashboardGridItem className={styles.tasksCell}>
                        <DashboardGrid columns="1.3fr 1fr" gap="md" className={styles.tasksGrid}>
                            <DashboardGridItem className={styles.checklistCell}>
                                <ChecklistSection tasks={tasks} isLoading={isLoadingTasks} allDone={allDone} />
                            </DashboardGridItem>
                            <DashboardGridItem className={styles.progressCell}>
                                <TaskProgressSection tasks={tasks} allDone={allDone} />
                            </DashboardGridItem>
                        </DashboardGrid>
                    </DashboardGridItem>

                    {/* Linha 2: Apresentações */}
                    <DashboardGridItem className={styles.presentationsCell}>
                        <PresentationsSection />
                    </DashboardGridItem>

                </DashboardGrid>
            </DashboardGridItem>

        </DashboardGrid>
    );
};

export default ActivityEngagementWrapperSection;