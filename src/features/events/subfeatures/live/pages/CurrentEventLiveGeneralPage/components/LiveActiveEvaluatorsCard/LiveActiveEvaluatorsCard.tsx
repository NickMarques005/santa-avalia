import React from "react";
import clsx from "clsx";
import { TbArrowRight, TbUserCheck } from "react-icons/tb";
import { LuCircleCheck } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import Button from "@/shared/components/controls/toggle/button/Button";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import SuccessStateFallback from "@/shared/components/feedback/success-state/SuccessStateFallback/SuccessStateFallback";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import { summarizeLiveWork } from "@/features/events/subfeatures/live/helpers/summarizeLiveWork";
import { formatCount } from "@/shared/utils/string/pluralize";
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

// Ninguém avaliando: diz se ainda falta algo (com atalho pras avaliações) ou se o evento já fechou tudo.
const IdleFallback: React.FC = () => {
  const { event } = useCurrentEventLive();
  const { navigateToEventLiveSub } = useEventNavigation();
  if (!event) return null;

  const { completedCount, openAwaitingCount, pendingProjectCount } =
    event.dashboard;
  const {
    remaining,
    resolvedWithoutGrade,
    hasNothingPlanned,
    isAllResolved,
    isAllCompleted,
  } = summarizeLiveWork(event.dashboard);

  if (hasNothingPlanned) {
    return (
      <EmptyStateFallback
        icon={<TbUserCheck size={28} />}
        title="Nenhuma avaliação prevista"
        description="Os projetos do evento ainda não têm formulários vinculados."
        size="small"
        className={styles.fallback}
      />
    );
  }

  if (isAllResolved) {
    return (
      <SuccessStateFallback
        icon={<LuCircleCheck size={36} color="currentColor" />}
        title={
          isAllCompleted
            ? "Todas as avaliações foram concluídas"
            : "Avaliações encerradas"
        }
        description={
          isAllCompleted
            ? `${formatCount(completedCount, "avaliação concluída", "avaliações concluídas")} no evento.`
            : `${formatCount(completedCount, "concluída", "concluídas")} · ${resolvedWithoutGrade} sem nota (não compareceu ou não avaliado).`
        }
        size="small"
        className={styles.fallback}
      />
    );
  }

  return (
    <EmptyStateFallback
      icon={<TbUserCheck size={28} />}
      title="Ninguém está avaliando no momento"
      description={
        <>
          {formatCount(remaining, "avaliação pendente", "avaliações pendentes")}{" "}
          em {formatCount(pendingProjectCount, "projeto", "projetos")}
          {openAwaitingCount > 0 &&
            ` · ${formatCount(openAwaitingCount, "vínculo aberto", "vínculos abertos")} aguardando avaliador`}
          .
        </>
      }
      size="small"
      className={styles.fallback}
      cta={
        <Button
          scheme="neutral"
          variant={"outline"}
          size="sm"
          rightIcon={TbArrowRight}
          onClick={() => navigateToEventLiveSub(event.id, "EVALUATIONS")}
        >
          Verificar
        </Button>
      }
    />
  );
};

const LiveActiveEvaluatorsCard: React.FC<LiveActiveEvaluatorsCardProps> = ({
  evaluations,
  onlineIds,
  isLoading,
}) => (
  <PageSectionCard
    title="Quem está avaliando agora"
    icon={TbUserCheck}
    iconSize={18}
    className={styles.card}
    contentClassName={styles.content}
    headerRight={
      evaluations.length > 0 ? (
        <span className={styles.countBadge}>{evaluations.length}</span>
      ) : undefined
    }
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
      <IdleFallback />
    ) : (
      <ul className={styles.list}>
        {evaluations.map((evaluation) => {
          const isOnline = onlineIds.has(evaluation.evaluator.id);
          return (
            <li key={evaluation.evaluationId} className={styles.row}>
              <span className={styles.avatarWrap}>
                {evaluation.evaluator.avatarUrl ? (
                  <img
                    src={evaluation.evaluator.avatarUrl}
                    alt={evaluation.evaluator.name}
                    className={styles.avatar}
                  />
                ) : (
                  <span className={clsx(styles.avatar, styles.avatarFallback)}>
                    {getInitials(evaluation.evaluator.name)}
                  </span>
                )}
                <span
                  className={clsx(
                    styles.presenceDot,
                    isOnline ? styles.online : styles.away,
                  )}
                  role="img"
                  aria-label={isOnline ? "Online" : "Ausente"}
                />
              </span>

              <div className={styles.info}>
                <span className={styles.name}>{evaluation.evaluator.name}</span>
                <span
                  className={styles.subtitle}
                  title={`${evaluation.projectName} · ${evaluation.formName}`}
                >
                  {evaluation.projectName} · {evaluation.formName}
                </span>
              </div>

              <time
                className={styles.time}
                dateTime={evaluation.lastActivityAt}
              >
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
