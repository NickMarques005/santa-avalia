import React from "react";
import clsx from "clsx";
import styles from "./ActivityRow.module.scss";
import { ActivityRowProps } from "./types";
import ActivityAvatar from "../ActivityAvatar";
import ActivityScopeTag from "../ActivityScopeTag";
import { splitActorPrefix } from "../../helpers/splitActorPrefix";
import MarkupText from "@shared/components/display/text/MarkupText";
import { stripInlineMarkup } from "@shared/utils/string/inlineMarkup";
import { formatCompactRelativeTime } from "@/shared/utils/date/formatDate";

// Autor (avatar) · frase da atividade · etiqueta do escopo · quando aconteceu.
const ActivityRow: React.FC<ActivityRowProps> = ({ activity, isUnread }) => {
  const { actorName, rest } = splitActorPrefix(
    activity.message,
    activity.actor?.name,
  );

  return (
    <li className={clsx(styles.row, isUnread && styles.unread)}>
      <ActivityAvatar activity={activity} />

      <p className={styles.message} title={stripInlineMarkup(activity.message)}>
        {actorName && <strong className={styles.actor}>{actorName} </strong>}
        <MarkupText message={rest} />
      </p>

      <div className={styles.meta}>
        <ActivityScopeTag scope={activity.scope} />
        <span className={styles.time}>
          {formatCompactRelativeTime(activity.createdAt)}
          {isUnread && <span className={styles.unreadDot} aria-label="Não lida" />}
        </span>
      </div>
    </li>
  );
};

export default ActivityRow;
