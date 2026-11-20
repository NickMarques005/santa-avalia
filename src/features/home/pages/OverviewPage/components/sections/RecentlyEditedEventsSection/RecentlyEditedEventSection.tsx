import React from "react";
import { LuArrowRight } from "react-icons/lu";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import styles from "./RecentlyEditedEventSection.module.scss";
import EditedEventCard from "./components/EditedEventCard";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import { RecentlyEditedEventItem } from "@/features/events/types/event.item.types";
import { useRecentlyEditedEvents } from "@/features/home/services/homeInsights.api";

interface RecentlyEditedEventsSectionProps {
    onEventClick?: (eventId: string) => void;
    onViewAll?: () => void;
}

const RecentlyEditedEventsSection: React.FC<RecentlyEditedEventsSectionProps> = ({
    onEventClick,
    onViewAll,
}) => {
    const { data: events = [], isLoading } = useRecentlyEditedEvents();

    return (
        <HomeCardSection
            header={{
                title: "Últimos Eventos Editados",
                subtitle: "Acesso rápido aos eventos recentes",
                actionSlot: onViewAll && (
                    <button className={styles.viewAll} onClick={onViewAll}>
                        Ver todos
                        <LuArrowRight size={13} />
                    </button>
                ),
            }}
            className={styles.card}
        >
            <div className={styles.gridScroll}>
                <BaseGrid<RecentlyEditedEventItem>
                    items={events}
                    initialLoading={isLoading}
                    renderCard={(event) => (
                        <EditedEventCard event={event} onClick={onEventClick} />
                    )}
                    minCardWidth={200}
                    className={styles.eventsGrid}
                    maxColumns={3}
                    gap={12}
                    cardAspectRatio={null}
                />
            </div>
        </HomeCardSection>
    );
};

export default RecentlyEditedEventsSection;