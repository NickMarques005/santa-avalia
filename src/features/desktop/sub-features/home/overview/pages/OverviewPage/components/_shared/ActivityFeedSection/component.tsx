import React from "react";
import styles from "./ActivityFeedSection.module.scss";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { useActivityFeedRedirect } from "@/shared/hooks/navigation/redirects/useActivityFeedRedirect";
import { ActivityFeedSectionProps } from "./types";

const ActivityFeedSection: React.FC<ActivityFeedSectionProps> = ({ items }) => {
  const { redirectToActivity } = useActivityFeedRedirect();

  const sorted = [...items].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Atividades Recentes</h3>
      <ul className={styles.list}>
        {sorted.map((item) => {
          const time = formatRelativeTimeFromNow(item.createdAt);

          const entity = item.entity;
          const isClickable = Boolean(entity?.type && entity?.id);

          const handleClick = () => {
            if (!isClickable) return;
            redirectToActivity(entity!.type, entity!.id);
          };

          return (
            <li key={item.id} className={styles.item}>
              <span className={styles.time}>{time}</span>
              <span className={styles.divider} />
              {isClickable ? (
                <button
                  type="button"
                  className={styles.link}
                  onClick={handleClick}
                  aria-label={`Ir para ${entity!.label ?? entity!.type}`}
                >
                  {item.message}
                </button>
              ) : (
                <span className={styles.desc}>{item.message}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ActivityFeedSection;
