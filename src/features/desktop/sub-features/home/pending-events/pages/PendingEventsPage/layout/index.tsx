import baseStyles from "@shared-styles/sections/desktop-section.module.scss";
import styles from "./PendingEventsLayout.module.scss";
import PendingEventFilters from "../components/shared/PendingEventFilters";
import PendingEventList from "../components/list/PendingEventList";
import BaseDivider from "@/shared/components/divider/BaseDivider";
import PendingEventCalendarButton from "../components/shared/PendingEventCalendarButton/component";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import mockPendingEvents from "@/shared/mocks/NextEventsMockData";
import PendingEventsGrid from "../components/grid/PendingEventsGrid";
import PendingEventsHeader from "../components/shared/PendingEventsHeader";

const PendingEventsLayout = () => {
    const { isTabletSmallDown, isMobileDown, isDesktopOrLarger, isBetween } = useResponsive();

    const toggleCalendarLabel = isMobileDown || isBetween("mobileLarge", "tabletSmall") ? undefined : "Visualizar em Calendário";
    const pendingEvents = mockPendingEvents;

    return (
        <section className={baseStyles.container}>
            <div className={baseStyles.wrapper}>
                <PendingEventsHeader />
                <div className={baseStyles.contentBox}>
                    <div className={styles.content}>
                        <div className={styles.controlsRow}>
                            <PendingEventFilters />
                            <PendingEventCalendarButton
                                content={toggleCalendarLabel}
                                iconSize={18}
                                onClick={() => console.log("Acionar calendário")}
                                style={{
                                    height: isTabletSmallDown ? 45 : "auto"
                                }} />
                        </div>
                        <BaseDivider />
                        <div className={styles.gridContainer}>
                            {isDesktopOrLarger ? (
                                <PendingEventsGrid pendingEvents={pendingEvents} />
                            ) : (
                                <PendingEventList pendingEvents={pendingEvents} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PendingEventsLayout;