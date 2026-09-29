import React from "react";
import clsx from "clsx";
import { TbUserCheck } from "react-icons/tb";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import type { LiveActiveEvaluation } from "@/features/events/types/event.live.overview.types";
import styles from "./LiveActiveEvaluatorsCard.module.scss";

interface LiveActiveEvaluatorsCardProps {
  evaluations: LiveActiveEvaluation[];
  // ids dos membros online agora (presença) — quem não está aqui aparece como ausente
  onlineIds: Set<string>;
  isLoading: boolean;
}

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

const LiveActiveEvaluatorsCard: React.FC<LiveActiveEvaluatorsCardProps> = ({ evaluations, onlineIds, isLoading }) => (
  <PageSectionCard
    title="Quem está avaliando agora"
    icon={TbUserCheck}
    iconSize={18}
    className={styles.card}
    contentClassName={styles.content}
    headerRight={evaluations.length > 0 ? <span className={styles.countBadge}>{evaluations.length}</span> : undefined}
  >
    {isLoading ? (
      <ul className={styles.list} aria-busy="true">
        {[0, 1, 2].map((index) => (
          <li key={index} className={styles.skeletonRow}>
            <span className={styles.skeletonAvatar} />
            <span className={styles.skeletonLines}>
              <span className={styles.skeletonLine} style={{ width: "55%" }} />
              <span className={styles.skeletonLine} style={{ width: "75%" }} />
            </span>
          </li>
        ))}
      </ul>
    ) : evaluations.length === 0 ? (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>
          <TbUserCheck size={22} />
        </span>
        <p>Ninguém está avaliando no momento</p>
      </div>
    ) : (
      <ul className={styles.list}>
        {evaluations.map((evaluation) => {
          const isOnline = onlineIds.has(evaluation.evaluator.id);
          return (
            <li key={evaluation.evaluationId} className={styles.row}>
              <span className={styles.avatarWrap}>
                {evaluation.evaluator.avatarUrl ? (
                  <img src={evaluation.evaluator.avatarUrl} alt={evaluation.evaluator.name} className={styles.avatar} />
                ) : (
                  <span className={clsx(styles.avatar, styles.avatarFallback)}>
                    {getInitials(evaluation.evaluator.name)}
                  </span>
                )}
                <span
                  className={clsx(styles.presenceDot, isOnline ? styles.online : styles.away)}
                  role="img"
                  aria-label={isOnline ? "Online" : "Ausente"}
                />
              </span>

              <div className={styles.info}>
                <span className={styles.name}>{evaluation.evaluator.name}</span>
                <span className={styles.subtitle} title={`${evaluation.projectName} · ${evaluation.formName}`}>
                  {evaluation.projectName} · {evaluation.formName}
                </span>
              </div>

              <time className={styles.time} dateTime={evaluation.lastActivityAt}>
                {formatRelativeTimeFromNow(evaluation.lastActivityAt)}
              </time>
            </li>
          );
        })}
      </ul>
    )}
  </PageSectionCard>
);

export default LiveActiveEvaluatorsCard;
