import React from "react";
import VirtualizedList from "@/shared/components/list/VirtualizedList";
import styles from "./RecentParticipatedEventList.module.scss";
import { RecentEvent } from "../RecentParticipatedEventCard/types";
import RecentParticipatedEventCard from "../RecentParticipatedEventCard";
import { RecentParticipatedEventListProps } from "./types";
import SkeletonCardList from "@/shared/components/skeleton/list/SkeletonCardList";
import SkeletonMiniHorizontalCard from "@/shared/components/skeleton/cards/SkeletonMiniHorizontalCard";

const RecentParticipatedEventList: React.FC<RecentParticipatedEventListProps> = ({
    items,
    onCardAction,
    onNavigateToEvent,
    isLoading = false,
}) => {
    return (
        <div className={styles.listContainer}>
            <VirtualizedList<RecentEvent>
                items={items}
                itemHeight={60}
                gap={4}
                overscan={6}
                renderItem={(item) => (
                    <RecentParticipatedEventCard
                        event={item}
                        onAction={(action) => onCardAction?.(action, item)}
                        navigateToEvent={onNavigateToEvent}
                    />
                )}
                initialLoading={isLoading}
                initialLoadingComponent={<SkeletonCardList SkeletonComponent={<SkeletonMiniHorizontalCard/>} />}
                className={styles.listWrap}
                hasMore={false}
            />
        </div>
    );
};

export default RecentParticipatedEventList;