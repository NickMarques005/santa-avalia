import React from "react";
import styles from "./ActivityFeedHeaderStats.module.scss";
import { ActivityFeedHeaderProps } from "./types";
import ActivityFeedStatCard from "../ActivityFeedStatCard";
import { LuActivity } from "react-icons/lu";
import { IoMdMailUnread } from "react-icons/io";
import { FaRegCalendar, FaRegClock } from "react-icons/fa6";

const ActivityFeedHeaderStats: React.FC<ActivityFeedHeaderProps> = ({
  total,
  unread,
  today,
  lastActivityAt,
}) => {
  return (
    <div className={styles.headerStats}>
      <div className={styles.statsContainer}>
        <ActivityFeedStatCard
          title="Total de atividades"
          value={total}
          icon={<LuActivity color={"#e9f5feff"} />}
          variant="primary"
        />
        <ActivityFeedStatCard
          title="Não lidas"
          value={unread}
          icon={<IoMdMailUnread color={"#fee9e9ff"} />}
          variant="danger"
        />
        <ActivityFeedStatCard
          title="Hoje"
          value={today}
          icon={<FaRegCalendar color={"#fef6e9ff"} />}
          variant="warning"
        />
        <ActivityFeedStatCard
          title="Última atividade"
          value={lastActivityAt ?? "—"}
          icon={<FaRegClock color={"#eeeeeeff"} />}
          variant="neutral"
        />
      </div>
    </div>
  );
};

export default ActivityFeedHeaderStats;
