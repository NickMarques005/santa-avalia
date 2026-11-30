import React from "react";
import clsx from "clsx";
import { FaChevronDown } from "react-icons/fa6";
import { TbBroadcast, TbCircleCheck, TbClock, TbClockHour4 } from "react-icons/tb";
import type { IconType } from "react-icons";
import styles from "./EvaluationSessionHeader.module.scss";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import { formatLiveTimeRange } from "@/features/events/subfeatures/live/helpers/formatLiveClock";
import type { LiveBoardGroup, LiveBoardSection } from "@/features/events/types/event.live.evaluation.types";

interface EvaluationSessionHeaderProps {
  group: LiveBoardGroup;
  expanded: boolean;
  onToggle: (expanded: boolean) => void;
}

// Ícone e cor do tile pelo estado da sessão (pendente = ainda não começou).
const SECTION_TILE: Record<LiveBoardSection, { icon: IconType; label: string; color: string }> = {
  active: { icon: TbBroadcast, label: "Em andamento", color: "#16a34a" },
  future: { icon: TbClockHour4, label: "Agendada", color: "#6366f1" },
  ended: { icon: TbCircleCheck, label: "Encerrada", color: "#64748b" },
  unassigned: { icon: TbClock, label: "Horário livre", color: "#d97706" },
};

// Cabeçalho de sessão da aba Avaliações: faixa inteira clicável. Os projetos da sessão são linhas irmãs da lista
// virtualizada — por isso o estado de abertura vem de fora (controlado) e os totais vêm de `group.summary` (as linhas
// da sessão podem estar em várias páginas).
const EvaluationSessionHeader: React.FC<EvaluationSessionHeaderProps> = ({ group, expanded, onToggle }) => {
  const { occurrence, isUnassigned, section, summary } = group;
  const tile = SECTION_TILE[section];
  const location = occurrence.meta?.isVirtual ? "Online" : occurrence.meta?.location;
  // Finalizadas = com nota + sem nota (não compareceu / não avaliado): nada mais a fazer nelas.
  const finished = summary.completed + summary.noGrade;
  const percent = summary.total > 0 ? Math.round((finished / summary.total) * 100) : 0;

  return (
    <button
      type="button"
      className={styles.header}
      aria-expanded={expanded}
      onClick={() => onToggle(!expanded)}
    >
      <IconTile icon={tile.icon} size={40} color={tile.color} />
      <span className={styles.titleText}>
        <span className={styles.title}>{isUnassigned ? "Horário livre" : (occurrence.meta?.title ?? "Sessão")}</span>
        <span className={styles.subtitle}>
          {isUnassigned
            ? "Disponíveis durante todo o período do evento"
            : [tile.label, formatLiveTimeRange(occurrence.startsAt, occurrence.endsAt), location]
                .filter(Boolean)
                .join(" · ")}
        </span>
      </span>

      {summary.overdue > 0 && (
        <span className={styles.overdueBadge}>
          {summary.overdue} {summary.overdue === 1 ? "atrasada" : "atrasadas"}
        </span>
      )}

      {summary.total > 0 && (
        <span className={styles.progress}>
          <span
            className={styles.progressTrack}
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Avaliações finalizadas"
          >
            <span className={styles.progressFill} style={{ width: `${percent}%`, background: tile.color }} />
          </span>
          <span className={styles.progressText}>
            {finished} de {summary.total} · {percent}%
          </span>
        </span>
      )}

      <span className={styles.chevronBox} aria-hidden="true">
        <FaChevronDown size={14} className={clsx(styles.chevron, expanded && styles.chevronOpen)} />
      </span>
    </button>
  );
};

export default EvaluationSessionHeader;
