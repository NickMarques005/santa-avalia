import React from "react";
import { FaUser } from "react-icons/fa6";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import MarkupText from "@shared/components/display/text/MarkupText";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { DisciplineActivityLogEntry } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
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
        <span className={styles.message}><MarkupText message={entry.message} /></span>
        <span className={styles.meta}>
          {entry.actorName && <>{entry.actorName} · </>}
          {formatRelativeTimeFromNow(entry.createdAt)}
        </span>
      </div>
    </div>
  );
};

export default DisciplineActivityItem;
