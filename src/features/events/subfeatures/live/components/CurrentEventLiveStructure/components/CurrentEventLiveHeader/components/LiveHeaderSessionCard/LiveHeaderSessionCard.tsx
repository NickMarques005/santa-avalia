import React, { useRef, useState } from "react";
import clsx from "clsx";
import { TbChevronDown, TbPresentation } from "react-icons/tb";
import { formatLiveTimeRange } from "@/features/events/subfeatures/live/helpers/formatLiveClock";
import type { Occurrence } from "@/shared/types/common/period/period.types";
import type { LiveSessionOverview } from "@/features/events/types/event.live.overview.types";
import LiveHeaderSessionPopover from "../LiveHeaderSessionPopover/LiveHeaderSessionPopover";
import styles from "./LiveHeaderSessionCard.module.scss";

interface LiveHeaderSessionCardProps {
  eventId: string;
  session: LiveSessionOverview | null;
  nextOccurrence: Occurrence | null;
  className?: string;
}

// Versão compacta (vidro sobre o fundo do header) do card "Sessão Atual" da
// aba Geral — mesma fonte de dados (useLiveCurrentSession). Mostra só o
// essencial (título, horário, progresso); o detalhe completo e o atalho pra
// aba Sessões ficam no popover aberto ao clicar.
const LiveHeaderSessionCard: React.FC<LiveHeaderSessionCardProps> = ({
  eventId,
  session,
  nextOccurrence,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const occurrence = session?.occurrence;
  const progress =
    session && session.totalProjects > 0 ? Math.round((session.completedProjects / session.totalProjects) * 100) : 0;

  const title = occurrence ? (occurrence.meta?.title ?? "Sessão em andamento") : "Nenhuma sessão em andamento";
  const subtitle = occurrence
    ? formatLiveTimeRange(occurrence.startsAt, occurrence.endsAt)
    : nextOccurrence
      ? `Próxima: ${formatLiveTimeRange(nextOccurrence.startsAt, nextOccurrence.endsAt)}`
      : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={clsx(styles.card, !session && styles.idle, isOpen && styles.open, className)}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <span className={styles.iconTile} aria-hidden="true">
          <TbPresentation size={17} />
        </span>

        <span className={styles.text}>
          <span className={styles.eyebrow}>
            {session && <span className={styles.liveDot} aria-hidden="true" />}
            Sessão atual
          </span>
          <span className={styles.title} title={title}>
            {title}
          </span>
          {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
        </span>

        {session && (
          <span
            className={styles.progress}
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Projetos avaliados na sessão"
          >
            <span className={styles.progressValue}>
              {session.completedProjects}/{session.totalProjects}
            </span>
            <span className={styles.track}>
              <span className={styles.fill} style={{ width: `${progress}%` }} />
            </span>
          </span>
        )}

        <TbChevronDown size={16} className={styles.chevron} aria-hidden="true" />
      </button>

      <LiveHeaderSessionPopover
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        triggerRef={triggerRef}
        eventId={eventId}
        session={session}
        nextOccurrence={nextOccurrence}
      />
    </>
  );
};

export default LiveHeaderSessionCard;
