import React from "react";
import clsx from "clsx";
import { TbClipboardList, TbClock, TbMapPin, TbX } from "react-icons/tb";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import { formatLiveTimeRange } from "@/features/events/helpers/live/formatLiveClock";
import type { Occurrence } from "@/shared/types/features/period/period.types";
import type { OccurrenceTemporalState } from "@/features/events/types/event.live.evaluation.types";
import { TEMPORAL_STATE_META } from "../../constants/temporalState.constants";
import styles from "./SessionHero.module.scss";

interface SessionHeroProps {
  temporalState: OccurrenceTemporalState;
  occurrence: Occurrence;
  main: string;
  sub?: string;
  isEmpty: boolean;
  progress: number;
  completedEvaluations: number;
  totalEvaluations: number;
  onClose?: () => void;
  // Reservado pra quando a ilustração (mascote) for adicionada — sem imagem,
  // o cabeçalho renderiza normalmente, só sem o desenho no canto.
  illustrationSrc?: string;
}

// Cabeçalho hero — cor muda por temporalState (ver .module.scss), fixo (não
// rola junto com o corpo).
const SessionHero: React.FC<SessionHeroProps> = ({
  temporalState,
  occurrence,
  main,
  sub,
  isEmpty,
  progress,
  completedEvaluations,
  totalEvaluations,
  onClose,
  illustrationSrc,
}) => {
  const stateMeta = TEMPORAL_STATE_META[temporalState];

  return (
    <div className={clsx(styles.hero, styles[`hero-${temporalState}`])}>
      {onClose && (
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Fechar detalhes da sessão"
        >
          <TbX size={18} />
        </button>
      )}

      <span
        className={clsx(styles.statusBadge, styles[stateMeta.className])}
      >
        {temporalState === "active" && (
          <span className={styles.liveDot} aria-hidden="true" />
        )}
        {stateMeta.label}
      </span>

      {/* "Sessão X" só vira selo pequeno quando o título tem um subtítulo de
          verdade pra virar o destaque grande; senão "Sessão X" é o próprio
          destaque (evita ficar sem título nenhum em destaque). */}
      {sub && (
        <div className={styles.eyebrow}>
          <TbClipboardList size={14} />
          {main}
        </div>
      )}

      <h2 className={styles.title}>{sub ?? main}</h2>

      <div className={styles.metaRow}>
        <span className={styles.metaItem}>
          <TbClock size={14} />
          {formatLiveTimeRange(occurrence.startsAt, occurrence.endsAt)}
        </span>
        {occurrence.meta?.location && (
          <span className={styles.metaItem}>
            <TbMapPin size={14} />
            {occurrence.meta.location}
          </span>
        )}
      </div>

      {!isEmpty && (
        <div className={styles.progressBlock}>
          <GenericProgressBar
            progress={progress}
            height={6}
            color="rgba(255,255,255,0.92)"
            trackClassName={styles.progressTrack}
          />
          <span className={styles.progressCaption}>
            {completedEvaluations}/{totalEvaluations} avaliações concluídas
          </span>
        </div>
      )}

      {/* Reservado pra ilustração (mascote/coral) — some sozinho sem src. */}
      {illustrationSrc && (
        <img
          src={illustrationSrc}
          alt=""
          aria-hidden="true"
          className={styles.illustration}
        />
      )}
    </div>
  );
};

export default SessionHero;
