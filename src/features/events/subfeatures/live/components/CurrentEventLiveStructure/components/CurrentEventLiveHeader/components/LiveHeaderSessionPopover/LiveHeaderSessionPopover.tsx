import React from "react";
import { TbAlertTriangle, TbArrowRight, TbClock, TbMapPin, TbPresentation, TbVideo } from "react-icons/tb";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink/ButtonLink";
import { formatLiveTimeRange } from "@/features/events/subfeatures/live/helpers/formatLiveClock";
import { buildCurrentEventLivePath } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import type { Occurrence } from "@/shared/types/common/period/period.types";
import type { LiveSessionOverview } from "@/features/events/types/event.live.overview.types";
import LiveHeaderPopoverShell from "../LiveHeaderPopoverShell/LiveHeaderPopoverShell";
import LiveHeaderMetricBar from "../LiveHeaderMetricBar/LiveHeaderMetricBar";
import styles from "./LiveHeaderSessionPopover.module.scss";

interface LiveHeaderSessionPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  eventId: string;
  session: LiveSessionOverview | null;
  nextOccurrence: Occurrence | null;
}

// Detalhes da sessão atual (ou da próxima, no estado ocioso) — abre a partir
// do LiveHeaderSessionCard / LiveHeaderSessionIcon. O "Ver Sessões" leva pra
// aba Sessões.
const LiveHeaderSessionPopover: React.FC<LiveHeaderSessionPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  eventId,
  session,
  nextOccurrence,
}) => {
  const occurrence = session?.occurrence ?? null;
  const meta = occurrence?.meta;

  const idleSubtitle = nextOccurrence
    ? `Próxima: ${nextOccurrence.meta?.title ? `${nextOccurrence.meta.title} · ` : ""}${formatLiveTimeRange(
        nextOccurrence.startsAt,
        nextOccurrence.endsAt,
      )}`
    : undefined;

  return (
    <LiveHeaderPopoverShell
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      icon={TbPresentation}
      eyebrow="Sessão atual"
      title={session ? (meta?.title ?? "Sessão em andamento") : "Nenhuma sessão em andamento"}
      subtitle={session ? undefined : idleSubtitle}
      footer={
        <ButtonLink
          to={buildCurrentEventLivePath("SESSIONS", eventId)}
          scheme="primary"
          variant="outline"
          size="sm"
          rightIcon={TbArrowRight}
          width="100%"
        >
          Ver Sessões
        </ButtonLink>
      }
    >
      {session && occurrence && (
        <>
          <ul className={styles.facts}>
            <li className={styles.fact}>
              <TbClock size={14} aria-hidden="true" />
              {formatLiveTimeRange(occurrence.startsAt, occurrence.endsAt)}
            </li>
            {meta?.location && (
              <li className={styles.fact}>
                {meta.isVirtual ? <TbVideo size={14} aria-hidden="true" /> : <TbMapPin size={14} aria-hidden="true" />}
                {meta.location}
              </li>
            )}
          </ul>

          {meta?.description && <p className={styles.description}>{meta.description}</p>}

          <div className={styles.metrics}>
            <LiveHeaderMetricBar
              label="Projetos avaliados"
              done={session.completedProjects}
              total={session.totalProjects}
            />
            <LiveHeaderMetricBar
              label="Avaliações concluídas"
              done={session.completedEvaluations}
              total={session.totalEvaluations}
            />
          </div>

          {session.unassignedProjectCount > 0 && (
            <div className={styles.warning}>
              <TbAlertTriangle size={15} aria-hidden="true" />
              {session.unassignedProjectCount}{" "}
              {session.unassignedProjectCount === 1 ? "projeto sem avaliador" : "projetos sem avaliador"}
            </div>
          )}
        </>
      )}
    </LiveHeaderPopoverShell>
  );
};

export default LiveHeaderSessionPopover;
