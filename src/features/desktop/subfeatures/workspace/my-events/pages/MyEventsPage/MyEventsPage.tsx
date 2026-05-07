import React from "react";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { useMyEventsService } from "@/shared/hooks/api/event/useMyEventsService";
import styles from "./MyEventsPage.module.scss";
import { MyEventStatusFilterValue } from "@/shared/constants/controls/filter/eventTypeFilterMap";
import { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useMyEventSelection } from "../../hooks/useMyEventSelection";
import MyEventsGrid from "./components/MyEventsGrid";
import MyEventsList from "./components/MyEventsList";
import MyEventsCalendar from "./components/MyEventsCalendar";
import { MyEventsHeader } from "./components/shared/MyEventsHeader";
import MyEventsControls from "./components/shared/MyEventsControls";

const DEFAULT_PAGE_LIMIT = 10;

const MyEventsPage: React.FC = () => {
    const sorterControls = useSorter<GlobalSorterValue>({ allowUndefined: true, initialValue: "recent" });
    const filterControls = useFilter<MyEventStatusFilterValue>({ allowUndefined: true, initialValue: "all" });
    const viewToggleControls = useViewToggle();
    const { isMobileLargeDown } = useResponsive();

    const {
        events,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
    } = useMyEventsService({
        limit: DEFAULT_PAGE_LIMIT,
        enabled: true,
        sort: sorterControls.selected,
        status: filterControls.selected,
    });

    const { handleSelectEvent } = useMyEventSelection();

    const showInitialLoading = isLoading && (!events || events.length === 0);

    const renderEventsView = () => {
        switch (viewToggleControls.selected) {
            case "grid":
                return (
                    <MyEventsGrid
                        events={events}
                        initialLoading={showInitialLoading}
                        itemMinWidth={240}
                        hasMore={!!hasNextPage}
                        isLoadingMore={!!isFetchingNextPage}
                        loadMore={fetchNextPage}
                        isFilterActive={filterControls.selected !== "all"}
                        onSelectEvent={handleSelectEvent}
                    />
                );
            case "list":
                return (
                    <MyEventsList
                        events={events}
                        initialLoading={showInitialLoading}
                        itemHeight={isMobileLargeDown ? 140 : 180}
                        hasMore={!!hasNextPage}
                        isLoadingMore={!!isFetchingNextPage}
                        onLoadMore={fetchNextPage}
                        isFilterActive={filterControls.selected !== "all"}
                        onSelectEvent={handleSelectEvent}
                    />
                );
            case "calendar":
                return <MyEventsCalendar events={events} />;
            default:
                return (
                    <MyEventsGrid
                        events={events}
                        initialLoading={showInitialLoading}
                        itemMinWidth={280}
                        hasMore={!!hasNextPage}
                        isLoadingMore={!!isFetchingNextPage}
                        loadMore={fetchNextPage}
                        isFilterActive={filterControls.selected !== "all"}
                        onSelectEvent={handleSelectEvent}
                    />
                );
        }
    };

    return (
        <section className={baseStyles.container}>
            <div className={baseStyles.wrapper}>
                <MyEventsHeader />

                <div className={baseStyles.contentBox}>
                    <MyEventsControls
                        sorterControls={sorterControls}
                        filterControls={filterControls}
                        viewToggleControls={viewToggleControls}
                    />
                    <div className={styles.content}>
                        {renderEventsView()}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MyEventsPage;