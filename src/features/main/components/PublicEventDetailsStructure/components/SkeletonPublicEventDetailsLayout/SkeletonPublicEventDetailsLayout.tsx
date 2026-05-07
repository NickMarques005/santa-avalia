import React from "react";
import styles from "./SkeletonPublicEventDetailsLayout.module.scss";
import layoutStyles from "../../layout/PublicEventDetailsLayout.module.scss";
import { SkeletonTabBar } from "@/shared/components/feedback/skeleton";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";

const SkeletonPublicEventDetailsLayout: React.FC = () => {
    return (
        <>
            {/* 1. Header do evento */}
            <div className={styles.eventHeaderSkeleton}>
                <div className={styles.eventCoverSkeleton} />
            </div>

            {/* Tab bar */}
            <div className={layoutStyles.tabBarWrapper}>
                <div className={layoutStyles.tabBarInner}>
                    <SkeletonTabBar
                        tabCount={4}
                        tabWidths={[72, 94, 76, 108]}
                        activeIndex={0}
                    />
                </div>
            </div>

            {/* Conteúdo */}
            <div className={layoutStyles.contentWrapper}>
                <div className={styles.loaderContainer}>
                    <BaseLoader size={36} color="#bebebe" />
                </div>
            </div>
        </>
    );
};

export default SkeletonPublicEventDetailsLayout;