import React from "react";
import clsx from "clsx";
import { Link } from "react-router-dom";
import { AWARD_ICONS } from "@/features/awards/constants/awardIcons";
import ProjectCoverAvatar from "@/shared/components/display/project/ProjectCoverAvatar";
import type { Award } from "@/features/awards/types/award.types";
import styles from "./AwardCard.module.scss";

interface AwardCardProps {
  award: Pick<Award, "name" | "description" | "icon" | "winners">;
  /** Escala da nota (só a gestão recebe `score`). */
  maxScore?: number;
  /** Ações da gestão (editar, ordem, excluir) no canto do card. */
  actions?: React.ReactNode;
  /** Texto abaixo do título (ex.: a regra, para a gestão). */
  meta?: React.ReactNode;
  /** Link do projeto premiado (área pública). */
  winnerHref?: (winner: Award["winners"][number]) => string | null;
  className?: string;
}

const formatScore = (value: number) => value.toLocaleString("pt-BR", { maximumFractionDigits: 2 });

// Um prêmio e seus projetos premiados — sem posição nem ordem por nota (a lista vem em ordem alfabética).
const AwardCard: React.FC<AwardCardProps> = ({ award, maxScore, actions, meta, winnerHref, className }) => {
  const Icon = AWARD_ICONS[award.icon]?.icon ?? AWARD_ICONS.trophy.icon;

  return (
    <article className={clsx(styles.card, className)}>
      <header className={styles.header}>
        <span className={styles.icon} aria-hidden="true">
          <Icon size={18} />
        </span>
        <div className={styles.titles}>
          <h4>{award.name}</h4>
          {award.description && <p>{award.description}</p>}
          {meta && <span className={styles.meta}>{meta}</span>}
        </div>
        {actions && <div className={styles.actions}>{actions}</div>}
      </header>

      {award.winners.length === 0 ? (
        <p className={styles.empty}>Nenhum projeto premiado ainda.</p>
      ) : (
        <ul className={styles.winners}>
          {award.winners.map((winner) => (
            <li key={winner.projectId} className={styles.winner}>
              <ProjectCoverAvatar image={winner.image} size="sm" />
              {winnerHref?.(winner) ? (
                <Link to={winnerHref(winner)!} className={styles.winnerName}>
                  {winner.name}
                </Link>
              ) : (
                <span className={styles.winnerName}>{winner.name}</span>
              )}
              {winner.score !== null && maxScore ? (
                <span className={styles.score}>
                  {formatScore(winner.score)}
                  <small>/{maxScore}</small>
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
};

export default AwardCard;
