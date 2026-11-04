import React from "react";
import { FaUser } from "react-icons/fa6";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import ActivityMessage from "@/features/activities/components/ActivityMessage";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { DisciplineActivityLogEntry } from "@/features/events/types/edit/discipline/discipline.types";
import styles from "./DisciplineActivityItem.module.scss";

interface DisciplineActivityItemProps {
  entry: DisciplineActivityLogEntry;
}

const DisciplineActivityItem: React.FC<DisciplineActivityItemProps> = ({ entry }) => {
  return (
    <div className={styles.card}>
      <AvatarWrap
        src={entry.actorAvatarUrl}
        alt={entry.actorName ?? "Sistema"}
        icon={FaUser}
        shape="circle"
        size={30}
      />
      <div className={styles.content}>
        <span className={styles.message}><ActivityMessage message={entry.message} /></span>
        <span className={styles.meta}>
          {entry.actorName && <>{entry.actorName} · </>}
          {formatRelativeTimeFromNow(entry.createdAt)}
        </span>
      </div>
    </div>
  );
};

export default DisciplineActivityItem;
