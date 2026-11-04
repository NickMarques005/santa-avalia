import React from "react";
import clsx from "clsx";
import { TbBroadcast, TbCalendarOff, TbCircleCheck, TbClockHour4 } from "react-icons/tb";
import type { IconType } from "react-icons";
import styles from "./EvaluationSessionHeader.module.scss";
import CompactCollapsibleSection from "@/shared/components/composition/collapsible/CompactCollapsibleSection";
import { formatLiveTimeRange } from "@/features/events/helpers/live/formatLiveClock";
import type { LiveBoardGroup, LiveBoardSection } from "@/features/events/types/event.live.evaluation.types";

interface EvaluationSessionHeaderProps {
  group: LiveBoardGroup;
  expanded: boolean;
  onToggle: (expanded: boolean) => void;
}

// Ícone do estado da sessão (pendente = ainda não começou).
const SECTION_ICON: Record<LiveBoardSection, { Icon: IconType; label: string; className: string }> = {
  active: { Icon: TbBroadcast, label: "Em andamento", className: styles.stateActive },
  future: { Icon: TbClockHour4, label: "Pendente", className: styles.stateFuture },
  ended: { Icon: TbCircleCheck, label: "Encerrada", className: styles.stateEnded },
  unassigned: { Icon: TbCalendarOff, label: "Sem sessão", className: styles.stateUnassigned },
};

// Cabeçalho de sessão da aba Avaliações: a sessão é contexto (secundário), então é uma linha fina, sem moldura. Os
// projetos da sessão são linhas irmãs da lista virtualizada — por isso o estado de abertura vem de fora (controlado)
// e os totais vêm de `group.summary` (as linhas da sessão podem estar em várias páginas).
const EvaluationSessionHeader: React.FC<EvaluationSessionHeaderProps> = ({ group, expanded, onToggle }) => {
  const { occurrence, isUnassigned, section, summary } = group;
  const { Icon, label, className } = SECTION_ICON[section];
  const location = occurrence.meta?.isVirtual ? "Online" : occurrence.meta?.location;

  return (
    <CompactCollapsibleSection
      expanded={expanded}
      onToggle={onToggle}
      titleContent={
        <span className={styles.titleBlock}>
          <Icon size={18} className={clsx(styles.stateIcon, className)} aria-label={label} role="img" />
          <span className={styles.titleText}>
            <span className={styles.title}>{isUnassigned ? "Sem sessão" : (occurrence.meta?.title ?? "Sessão")}</span>
            <span className={styles.subtitle}>
              {isUnassigned
                ? "Disponíveis durante todo o período do evento"
                : [formatLiveTimeRange(occurrence.startsAt, occurrence.endsAt), location].filter(Boolean).join(" · ")}
            </span>
          </span>
        </span>
      }
      extraContent={
        <>
          {summary.overdue > 0 && (
            <span className={styles.overdueBadge}>
              {summary.overdue} {summary.overdue === 1 ? "atrasada" : "atrasadas"}
            </span>
          )}
          <span className={styles.count}>
            {summary.completed}/{summary.total}
          </span>
        </>
      }
    />
  );
};

export default EvaluationSessionHeader;
