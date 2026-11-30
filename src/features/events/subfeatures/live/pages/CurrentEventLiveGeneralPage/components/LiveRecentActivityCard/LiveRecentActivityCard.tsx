import React from "react";
import clsx from "clsx";
import { TbHistory, TbInbox } from "react-icons/tb";
import { FaRegUser } from "react-icons/fa";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import InfoSideRow from "@/shared/components/composition/row/InfoSideRow";
import ActivityIconWrap from "@/features/activities/components/ActivityIconWrap";
import MarkupText from "@shared/components/display/text/MarkupText";
import { eventActivityScopeLabelMap } from "@/features/activities/constants/event-activity-scope.map.labels";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import type { ActivitySeverity, EventActivity } from "@/features/activities/types/activity.types";
import styles from "./LiveRecentActivityCard.module.scss";

interface LiveRecentActivityCardProps {
  activities: EventActivity[];
  isLoading: boolean;
  // opcional: quando informado, renderiza um "Ver todas" no header (usado na
  // aba Avaliações, que mostra só um recorte da atividade recente).
  onViewAll?: () => void;
}

const SEVERITY_LABEL: Partial<Record<ActivitySeverity, string>> = {
  warning: "Atenção",
  critical: "Crítico",
};

const LiveRecentActivityCard: React.FC<LiveRecentActivityCardProps> = ({ activities, isLoading, onViewAll }) => (
  <PageSectionCard
    title="Atividade Recente"
    icon={TbHistory}
    iconSize={18}
    className={styles.card}
    headerRight={
      onViewAll ? (
        <button type="button" className={styles.viewAllButton} onClick={onViewAll}>
          Ver todas
        </button>
      ) : undefined
    }
  >
    {isLoading ? (
      <ul className={styles.list} aria-busy="true">
        {[0, 1, 2, 3].map((index) => (
          <li key={index} className={styles.skeletonRow}>
            <span className={styles.skeletonIcon} />
            <span className={styles.skeletonLines}>
              <span className={styles.skeletonLine} style={{ width: "70%" }} />
              <span className={styles.skeletonLine} style={{ width: "40%" }} />
            </span>
          </li>
        ))}
      </ul>
    ) : activities.length === 0 ? (
      <div className={styles.empty}>
        <TbInbox size={30} />
        <p>Nenhuma atividade recente</p>
      </div>
    ) : (
      <ul className={styles.list}>
        {activities.map((activity) => {
          const severityLabel = SEVERITY_LABEL[activity.severity];
          return (
            <li key={activity.id} className={clsx(styles.item, styles[`severity-${activity.severity}`])}>
              <span className={styles.iconCell}>
                <ActivityIconWrap type={activity.scope} size={36} />
                {/* Selo de quem fez: só em ação de pessoa (atividade do sistema não tem actor); sem foto, ícone de pessoa. */}
                {activity.actor && (
                  <AvatarWrap
                    src={activity.actor.avatarUrl}
                    alt={activity.actor.name}
                    icon={FaRegUser}
                    shape="circle"
                    size={18}
                    fallbackIconSize={10}
                    scheme="neutral"
                    variant="outline"
                    className={styles.actorAvatar}
                  />
                )}
              </span>

              <InfoSideRow
                className={styles.itemBody}
                info={
                  <div className={styles.text}>
                    <p className={styles.message}><MarkupText message={activity.message} /></p>
                    <span className={styles.detail}>
                      {eventActivityScopeLabelMap[activity.scope]}
                      {activity.actor && <> · {activity.actor.name}</>}
                    </span>
                  </div>
                }
                side={
                  <div className={styles.side}>
                    <time className={styles.time} dateTime={activity.createdAt}>
                      {formatRelativeTimeFromNow(activity.createdAt)}
                    </time>
                    {severityLabel && <span className={styles.severityTag}>{severityLabel}</span>}
                  </div>
                }
              />
            </li>
          );
        })}
      </ul>
    )}
  </PageSectionCard>
);

export default LiveRecentActivityCard;
