import React from "react";
import { Link } from "react-router-dom";
import { AWARD_ICONS } from "@/features/awards/constants/awardIcons";
import { formatAwardScore } from "@/features/awards/helpers/awardScore";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import ProjectCoverAvatar from "@/shared/components/display/project/ProjectCoverAvatar";
import type { AwardCriteria } from "@/features/awards/helpers/awardCriteria";
import type { Award, AwardWinner } from "@/features/awards/types/award.types";
import styles from "./AwardDetailsFloatingPanel.module.scss";

interface AwardDetailsFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  award: Pick<Award, "name" | "description" | "icon" | "winners">;
  /** Escala da nota: só a gestão recebe, e com ela vêm a nota e a origem (regra × à mão). */
  maxScore?: number;
  /** Como os premiados foram definidos (gestão). */
  criteria?: AwardCriteria;
  winnerHref?: (winner: AwardWinner) => string | null;
}

const winnersLabel = (count: number) =>
  count === 0 ? "Nenhum projeto premiado" : `${count} ${count === 1 ? "projeto premiado" : "projetos premiados"}`;

// Prêmio completo: descrição, critério (gestão) e todos os premiados.
const AwardDetailsFloatingPanel: React.FC<AwardDetailsFloatingPanelProps> = ({ isOpen, onClose, award, maxScore, criteria, winnerHref }) => {
  const Icon = AWARD_ICONS[award.icon]?.icon ?? AWARD_ICONS.trophy.icon;
  const count = award.winners.length;
  // A origem só diz algo quando o prêmio mistura regra e escolha à mão: aí marca só as inclusões manuais.
  const markManual = maxScore !== undefined && award.winners.some((winner) => winner.source === "rule");

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={onClose} size="sm">
      <FloatingPanelHeader title={award.name} icon={Icon} iconColor="#a16207" subtitle={winnersLabel(count)} onClose={onClose} />
      <FloatingPanelContent>
        <div className={styles.body}>
          {(award.description || criteria) && (
            <section className={styles.summary}>
              {award.description && <p className={styles.description}>{award.description}</p>}
              {criteria && (
                <div className={styles.criteria}>
                  <span className={styles.criteriaLabel}>Como os premiados foram definidos</span>
                  <strong className={styles.criteriaTitle}>{criteria.title}</strong>
                  <p className={styles.criteriaText}>{criteria.description}</p>
                  {criteria.stats.length > 0 && <span className={styles.criteriaStats}>{criteria.stats.join(" · ")}</span>}
                </div>
              )}
            </section>
          )}

          {count === 0 ? (
            <p className={styles.empty}>Nenhum projeto recebeu este prêmio até agora.</p>
          ) : (
            <ul className={styles.list}>
              {award.winners.map((winner) => {
                const href = winnerHref?.(winner);
                return (
                  <li key={winner.projectId} className={styles.item}>
                    <ProjectCoverAvatar image={winner.image} size="md" />
                    <div className={styles.itemText}>
                      {href ? (
                        <Link to={href} className={styles.name} onClick={onClose}>
                          {winner.name}
                        </Link>
                      ) : (
                        <span className={styles.name}>{winner.name}</span>
                      )}
                      {markManual && winner.source === "manual" && <span className={styles.source}>Incluído pela organização</span>}
                    </div>
                    {maxScore ? (
                      winner.score !== null ? (
                        <span className={styles.score}>
                          {formatAwardScore(winner.score)}
                          <small>/{maxScore}</small>
                        </span>
                      ) : (
                        <span className={styles.noScore}>Sem nota</span>
                      )
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </FloatingPanelContent>
    </BaseFloatingPanel>
  );
};

export default AwardDetailsFloatingPanel;
