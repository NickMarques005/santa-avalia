import React, { useMemo } from "react";
import styles from "./EditEventActivitiesPage.module.scss";
import VirtualizedList from "@/shared/components/list/VirtualizedList";
import DefaultActivityCard from "@/shared/components/card/activity/DefaultActivityCard";
import { EventActivity } from "@/shared/types/features/activity/activity.types";
import { generateMockEditEventActivities, mockEditEventActivities } from "@/shared/mocks/editEventActivitiesMockData";
import { useEventActivityBehavior } from "../../../hooks/edit/useEventActivityBehavior";
import FormHeader from "@/shared/components/form/FormHeader";
import { formatActivitySummary } from "../../../hooks/edit/activity.utils";
import EventActivityToolbar from "../../../components/edit/activities/EventActivityToolbar";
import ActivityStatsCard from "../../../components/edit/activities/ActivityStatsCard";
import CollapsibleSection from "@/shared/components/form/CollapsibleSection";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import RefreshLoader from "@/shared/components/loader/RefreshLoader";

const EditEventActivitiesPage: React.FC = () => {
    // Mock: gerando atividades extras para teste de virtualização
    const allActivities = useMemo(() => {
        return [...mockEditEventActivities, ...generateMockEditEventActivities(50)];
    }, []);

    // Hook para gerenciar atividades
    const {
        filteredActivities,
        timeRange,
        setTimeRange,
        scopeFilter,
        setScopeFilter,
        unreadCount,
        markAllAsRead,
        exportToCSV,
        refreshActivities,
        isRefreshing,
    } = useEventActivityBehavior(allActivities, {
        initialTimeRange: "all",
        initialScope: "all",
        autoSort: true,
    });

    const handleActivityClick = (activity: EventActivity) => {
        console.log("Activity clicked:", activity);
    };

    const handleMarkAllRead = () => {
        if (unreadCount === 0) {
            alert("Todas as atividades já foram lidas!");
            return;
        }

        const confirm = window.confirm(
            `Deseja marcar ${unreadCount} ${unreadCount === 1 ? "atividade" : "atividades"} como lida(s)?`
        );

        if (confirm) {
            markAllAsRead();
        }
    };

    const handleExport = () => {
        const timestamp = new Date().toISOString().split("T")[0];
        const scopeText = scopeFilter !== "all" ? `-${scopeFilter}` : "";
        const filename = `atividades-evento${scopeText}-${timestamp}.csv`;
        exportToCSV(filename);
    };

    const handleRefresh = async () => {
        await refreshActivities();
    };

    return (
        <div className={styles.content}>
            <FormHeader
                title="Atividades do Evento"
                description={formatActivitySummary(filteredActivities.length, unreadCount, scopeFilter)}
                rightContent={
                    <div className={styles.headerActions}>
                        <SecondaryButton
                            onClick={handleRefresh}
                            loading={isRefreshing}
                            disabled={isRefreshing}
                            text="Atualizar"
                            variant="simple"
                            iconRightName="RiRefreshLine"
                            autoIconPadding={false}
                            showLoader={true}
                            loaderComponent={<RefreshLoader size={18} />}
                        />
                    </div>
                }
            />

            <EventActivityToolbar
                timeRange={timeRange}
                onTimeRangeChange={setTimeRange}
                scopeFilter={scopeFilter}
                onScopeFilterChange={setScopeFilter}
                onExport={handleExport}
                onMarkAllRead={handleMarkAllRead}
            />

            <CollapsibleSection title={"Estatísticas por Tipo"}>
                <ActivityStatsCard activities={filteredActivities} />
            </CollapsibleSection>

            <div className={styles.listContainer}>
                <VirtualizedList<EventActivity>
                    items={filteredActivities}
                    itemHeight={110}
                    gap={8}
                    overscan={40}
                    renderItem={(activity) => (
                        <DefaultActivityCard
                            activity={activity}
                            onClick={() => handleActivityClick(activity)}
                        />
                    )}
                    emptyComponent={
                        <div className={styles.emptyState}>
                            <div className={styles.emptyIcon}>📭</div>
                            <h3 className={styles.emptyTitle}>Nenhuma atividade encontrada</h3>
                            <p className={styles.emptyDescription}>
                                {scopeFilter !== "all" || timeRange !== "all"
                                    ? "Não há atividades que correspondam aos filtros selecionados. Tente ajustar os filtros."
                                    : "Ainda não há atividades registradas para este evento."}
                            </p>
                        </div>
                    }
                />
            </div>
        </div>
    );
};

export default EditEventActivitiesPage;