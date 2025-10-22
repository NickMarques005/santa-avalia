import React from "react";
import styles from "./ActivityFeedHeaderStats.module.scss";
import { ActivityFeedHeaderProps } from "./types";
import ActivityFeedStatCard from "../ActivityFeedStatCard";
import BaseIcon from "@/shared/components/icon/BaseIcon";

const ActivityFeedHeaderStats: React.FC<ActivityFeedHeaderProps> = ({ total, unread, today, lastActivityAt }) => {
    return (
        <div className={styles.headerStats}>
            <div className={styles.statsContainer}>
                <ActivityFeedStatCard title="Total de atividades" value={total} icon={<BaseIcon name={"LuActivity"} color={"#e9f5feff"}/>} variant="primary" />
                <ActivityFeedStatCard title="Não lidas" value={unread} icon={<BaseIcon name={"IoMdMailUnread"} color={"#fee9e9ff"}/>} variant="danger" />
                <ActivityFeedStatCard title="Hoje" value={today} icon={<BaseIcon name={"FaRegCalendar"} color={"#fef6e9ff"}/>} variant="warning" />
                <ActivityFeedStatCard title="Última atividade" value={lastActivityAt ?? "—"} icon={<BaseIcon name={"FaRegClock"} color={"#eeeeeeff"} />} variant="neutral" />
            </div>
        </div>
    );
};

export default ActivityFeedHeaderStats;