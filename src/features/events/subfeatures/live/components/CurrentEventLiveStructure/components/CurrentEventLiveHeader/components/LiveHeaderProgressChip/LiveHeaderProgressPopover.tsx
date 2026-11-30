import React from "react";
import { TbArrowRight, TbChecklist } from "react-icons/tb";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink/ButtonLink";
import { buildCurrentEventLivePath } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import LiveHeaderPopoverShell from "../LiveHeaderPopoverShell/LiveHeaderPopoverShell";
import LiveHeaderMetricBar from "../LiveHeaderMetricBar/LiveHeaderMetricBar";
import styles from "./LiveHeaderProgressPopover.module.scss";
import { summarizeLiveWork } from "@/features/events/subfeatures/live/helpers/summarizeLiveWork";
import { formatCount } from "@/shared/utils/string/pluralize";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useSetOpenAssignmentsClosed } from "@/features/evaluations/services/useSetOpenAssignmentsClosed.api";
import { useResourceToast } from "@/shared/hooks/toast/useResourceToast";

interface LiveHeaderProgressPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  event: EventLiveData;
}

const percent = (part: number, total: number) => (total > 0 ? Math.min(100, Math.round((part / total) * 100)) : 0);

// Detalhamento do progresso do evento: projetos finalizados, avaliações
// feitas, o que ainda falta pra terminar tudo e a quebra por situação.
const LiveHeaderProgressPopover: React.FC<LiveHeaderProgressPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  event,
}) => {
  const {
    completedCount,
    totalScheduledEvaluations,
    evaluatedProjectCount,
    inProgressCount,
    pendingCount,
    overdueCount,
    noShowCount,
    openAwaitingCount,
    pendingProjectCount,
  } = event.dashboard;

  const { remaining, resolvedCount, resolvedWithoutGrade, isAllResolved, isAllCompleted, openAcceptingCount, openClosableCount } =
    summarizeLiveWork(event.dashboard);
  // Nada pendente, mas vínculo aberto ainda aceita avaliador novo: só acaba de vez quando as vagas são encerradas.
  const onlyOpenSlotsLeft = !isAllResolved && remaining === 0 && openAcceptingCount > 0;
  const closeOpenSlots = useSetOpenAssignmentsClosed();
  const toast = useResourceToast();
  const handleCloseOpenSlots = () =>
    closeOpenSlots.mutate(
      { eventId: event.id, closed: true },
      {
        onSuccess: (response) =>
          toast.success({
            title: "Vagas encerradas",
            message: `${formatCount(response.data?.updated ?? 0, "vínculo aberto", "vínculos abertos")} não aceita mais avaliador novo.`,
          }),
        onError: (err) => toast.error({ title: "Não foi possível encerrar as vagas", message: err.message }),
      },
    );

  const breakdown = [
    { label: "Em andamento", value: inProgressCount },
    { label: "Pendentes", value: pendingCount },
    ...(openAwaitingCount > 0 ? [{ label: "Abertas sem avaliador", value: openAwaitingCount }] : []),
    ...(openAcceptingCount > 0 ? [{ label: "Abertas com vagas", value: openAcceptingCount }] : []),
    ...(overdueCount > 0 ? [{ label: "Atrasadas", value: overdueCount }] : []),
    { label: "Ausências", value: noShowCount },
  ];

  return (
    <LiveHeaderPopoverShell
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      icon={TbChecklist}
      eyebrow="Progresso do evento"
      title={`${percent(resolvedCount, totalScheduledEvaluations)}% concluído`}
      footer={
        <ButtonLink
          to={buildCurrentEventLivePath("EVALUATIONS", event.id)}
          scheme="primary"
          variant="outline"
          size="sm"
          rightIcon={TbArrowRight}
          width="100%"
        >
          Ver Avaliações
        </ButtonLink>
      }
    >
      <div className={styles.metrics}>
        <LiveHeaderMetricBar label="Avaliações finalizadas" done={resolvedCount} total={totalScheduledEvaluations} />
        <LiveHeaderMetricBar label="Projetos avaliados" done={evaluatedProjectCount} total={event.projectCount} />
      </div>

      <div className={isAllResolved ? styles.doneBox : styles.remaining}>
        {isAllResolved ? (
          isAllCompleted ? (
            "Todas as avaliações previstas foram concluídas."
          ) : (
            `Avaliações encerradas: ${completedCount} concluídas · ${resolvedWithoutGrade} sem nota.`
          )
        ) : onlyOpenSlotsLeft ? (
          <>
            Nada pendente, mas <strong>{formatCount(openAcceptingCount, "vínculo aberto", "vínculos abertos")}</strong>{" "}
            ainda {openAcceptingCount === 1 ? "aceita" : "aceitam"} avaliador novo. Encerre as vagas para concluir as
            avaliações de vez.
          </>
        ) : (
          <>
            Faltam <strong>{formatCount(remaining, "avaliação", "avaliações")}</strong> em{" "}
            <strong>{formatCount(pendingProjectCount, "projeto", "projetos")}</strong> para concluir tudo.
          </>
        )}
      </div>

      {event.permissions.canManageEvaluations && openClosableCount > 0 && (
        <Button
          scheme="primary"
          variant="outline"
          size="sm"
          width="100%"
          loading={closeOpenSlots.isPending}
          onClick={handleCloseOpenSlots}
        >
          Encerrar vagas abertas ({openClosableCount})
        </Button>
      )}

      <ul className={styles.breakdown}>
        {breakdown.map((item) => (
          <li key={item.label} className={styles.breakdownItem}>
            <span className={styles.breakdownValue}>{item.value}</span>
            <span className={styles.breakdownLabel}>{item.label}</span>
          </li>
        ))}
      </ul>
    </LiveHeaderPopoverShell>
  );
};

export default LiveHeaderProgressPopover;
