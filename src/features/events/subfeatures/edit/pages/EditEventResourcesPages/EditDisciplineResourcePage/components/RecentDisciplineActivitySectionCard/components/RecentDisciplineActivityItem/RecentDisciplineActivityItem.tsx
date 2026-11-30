import React from "react";
import { TbBook2 } from "react-icons/tb";
import { DisciplineActivityLogEntry } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import MarkupText from "@shared/components/display/text/MarkupText";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./RecentDisciplineActivityItem.module.scss";

interface RecentDisciplineActivityItemProps {
  activity: DisciplineActivityLogEntry;
}

// DisciplineActivityLogEntry é o shape reduzido do backend (o mesmo de
// discipline.recentActivity na detail page) e não carrega `kind`, então,
// diferente de RecentFormActivityItem/RecentProjectActivityItem, o badge
// não varia por tipo de ação — usa sempre o ícone de disciplina.
const RecentDisciplineActivityItem: React.FC<RecentDisciplineActivityItemProps> = ({
  activity,
}) => {
  const hasAvatar = !!activity.actorAvatarUrl;

  return (
    <div className={styles.item}>
      <div className={styles.avatarWrapper}>
        {hasAvatar ? (
          <>
            <img
              src={activity.actorAvatarUrl}
              alt=""
              className={styles.avatar}
            />
            <span className={styles.actionBadge}>
              <TbBook2 size={11} />
            </span>
          </>
        ) : (
          <div className={styles.avatarFallback}>
            <TbBook2 size={16} color="#727882" />
          </div>
        )}
      </div>

      <div className={styles.info}>
        <span className={styles.message}>
          <MarkupText message={activity.message} />
        </span>

        <span className={styles.time}>
          {activity.actorName && <>{activity.actorName} · </>}
          {formatRelativeTimeFromNow(activity.createdAt)}
        </span>
      </div>
    </div>
  );
};

export default RecentDisciplineActivityItem;
