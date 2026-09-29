import React from "react";
import type { DisciplineItem } from "@/features/disciplines/types/discipline.types";
import HoverOverflowListWrap from "@/shared/components/overlay/popover/HoverOverflowListWrap";
import LiveProjectDisciplineBadge from "../LiveProjectDisciplineBadge/LiveProjectDisciplineBadge";
import styles from "./LiveProjectDisciplineBadges.module.scss";

interface LiveProjectDisciplineBadgesProps {
  disciplines: DisciplineItem[];
  maxVisible?: number;
  projectName: string;
}

const LiveProjectDisciplineBadges: React.FC<LiveProjectDisciplineBadgesProps> = ({
  disciplines,
  maxVisible = 2,
  projectName,
}) => {
  if (disciplines.length === 0) return null;

  const visible = disciplines.slice(0, maxVisible);
  const overflow = disciplines.slice(maxVisible);

  return (
    // sem wrapper de propósito: os badges (e o "+X") são itens diretos da linha
    // do card, pra quebrarem junto com a equipe quando não couberem
    <>
      {visible.map((discipline) => (
        <LiveProjectDisciplineBadge key={discipline.id} discipline={discipline} />
      ))}

      {overflow.length > 0 && (
        // o card inteiro é clicável (abre o drawer) — o "+X" não pode disparar isso
        <span className={styles.overflowWrap} onClick={(e) => e.stopPropagation()}>
          <HoverOverflowListWrap
            items={overflow}
            getKey={(discipline) => discipline.id}
            renderItem={(discipline) => <LiveProjectDisciplineBadge discipline={discipline} variant="plain" />}
            title="Outras disciplinas"
            className={styles.moreBadge}
            ariaLabel={`Mais ${overflow.length} disciplinas de ${projectName}`}
          >
            +{overflow.length}
          </HoverOverflowListWrap>
        </span>
      )}
    </>
  );
};

export default LiveProjectDisciplineBadges;
