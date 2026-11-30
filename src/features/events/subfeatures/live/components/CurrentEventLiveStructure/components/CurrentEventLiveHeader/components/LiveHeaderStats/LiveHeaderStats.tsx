import React from "react";
import clsx from "clsx";
import { TbClipboardCheck, TbFolderOpen } from "react-icons/tb";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { useLiveEventPresence } from "@/features/events/subfeatures/live/hooks";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import { summarizeLiveWork } from "@/features/events/subfeatures/live/helpers/summarizeLiveWork";
import styles from "./LiveHeaderStats.module.scss";

interface LiveHeaderStatsProps {
  event: EventLiveData;
  className?: string;
}

const percent = (part: number, total: number) => (total > 0 ? Math.min(100, Math.round((part / total) * 100)) : 0);

// Faixa de métricas do header — 4 blocos (membros, online, projetos,
// avaliações) em vez de pílulas soltas. Em larguras estreitas vira grade 2×2
// (container query no próprio bloco, não na viewport).
const LiveHeaderStats: React.FC<LiveHeaderStatsProps> = ({ event, className }) => {
  const { onlineCount, onlineMembers, isSocialEnabled } = useLiveEventPresence(event);
  const { totalScheduledEvaluations, evaluatedProjectCount } = event.dashboard;
  const { resolvedCount } = summarizeLiveWork(event.dashboard);
  const evaluationsPercent = percent(resolvedCount, totalScheduledEvaluations);

  return (
    <div className={clsx(styles.wrapper, className)}>
      <div className={clsx(styles.strip, !isSocialEnabled && styles.stripWithoutOnline)}>
        <div className={styles.stat}>
          <AvatarGroup
            members={event.members}
            count={event.memberCount}
            scheme="gray"
            size={28}
            maxVisible={3}
            hasLabel={false}
          />
          <div className={styles.text}>
            <span className={styles.value}>{event.memberCount}</span>
            <span className={styles.label}>{event.memberCount === 1 ? "membro" : "membros"}</span>
          </div>
        </div>

        {isSocialEnabled && (
          <div className={clsx(styles.stat, styles.online)}>
            <AvatarGroup
              members={onlineMembers}
              count={onlineCount}
              scheme="gray"
              size={28}
              maxVisible={3}
              hasLabel={false}
            />
            <div className={styles.text}>
              <span className={styles.value}>
                <span className={styles.liveDot} aria-hidden="true" />
                {onlineCount}
              </span>
              <span className={styles.label}>online agora</span>
            </div>
          </div>
        )}

        <div className={styles.stat}>
          <span className={styles.iconTile} aria-hidden="true">
            <TbFolderOpen size={17} />
          </span>
          <div className={styles.text}>
            <span className={styles.value}>
              {evaluatedProjectCount}/{event.projectCount}
            </span>
            <span className={styles.label}>{event.projectCount === 1 ? "projeto avaliado" : "projetos avaliados"}</span>
          </div>
        </div>

        <div className={styles.stat}>
          <span className={styles.iconTile} aria-hidden="true">
            <TbClipboardCheck size={17} />
          </span>
          <div className={styles.text}>
            <span className={styles.value}>
              {resolvedCount}/{totalScheduledEvaluations}
              <span className={styles.percent}>{evaluationsPercent}%</span>
            </span>
            <span
              className={styles.track}
              role="progressbar"
              aria-valuenow={evaluationsPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Avaliações finalizadas"
            >
              <span className={styles.fill} style={{ width: `${evaluationsPercent}%` }} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveHeaderStats;
