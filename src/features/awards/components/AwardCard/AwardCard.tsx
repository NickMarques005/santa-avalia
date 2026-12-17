import React, { useState } from "react";
import clsx from "clsx";
import { Link } from "react-router-dom";
import { LuChevronRight } from "react-icons/lu";
import { AWARD_ICONS } from "@/features/awards/constants/awardIcons";
import AwardDetailsFloatingPanel from "@/features/awards/components/AwardDetailsFloatingPanel";
import { formatAwardScore } from "@/features/awards/helpers/awardScore";
import type { AwardCriteria } from "@/features/awards/helpers/awardCriteria";
import ProjectCoverAvatar from "@/shared/components/display/project/ProjectCoverAvatar";
import HoverOverflowListWrap from "@/shared/components/overlay/popover/HoverOverflowListWrap";
import type { Award, AwardWinner } from "@/features/awards/types/award.types";
import styles from "./AwardCard.module.scss";

/** Premiados mostrados no card; o resto vai para o "+N" (hover) e para o painel de detalhes. */
const VISIBLE_WINNERS = 3;

interface AwardCardProps {
  award: Pick<Award, "name" | "description" | "icon" | "winners">;
  /** Escala da nota (só a gestão recebe `score`). */
  maxScore?: number;
  /** Ações da gestão (editar, ordem, excluir) no canto do card. */
  actions?: React.ReactNode;
  /** Como os premiados foram definidos (só a gestão): selo no card, explicação no painel. */
  criteria?: AwardCriteria;
  /** Link do projeto premiado (área pública). */
  winnerHref?: (winner: AwardWinner) => string | null;
  className?: string;
}

const pluralProjects = (count: number) =>
  `${count} ${count === 1 ? "projeto" : "projetos"}`;

// Um prêmio e seus projetos premiados — sem posição nem ordem por nota (a lista vem em ordem alfabética).
// Clicar no card (fora de botões/links) abre o painel com a premiação completa.
const AwardCard: React.FC<AwardCardProps> = ({
  award,
  maxScore,
  actions,
  criteria,
  winnerHref,
  className,
}) => {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const Icon = AWARD_ICONS[award.icon]?.icon ?? AWARD_ICONS.trophy.icon;
  const visible = award.winners.slice(0, VISIBLE_WINNERS);
  const hidden = award.winners.slice(VISIBLE_WINNERS);

  const renderScore = (winner: AwardWinner) =>
    winner.score !== null && maxScore ? (
      <span className={styles.score}>
        {formatAwardScore(winner.score)}
        <small>/{maxScore}</small>
      </span>
    ) : null;

  const renderName = (winner: AwardWinner) => {
    const href = winnerHref?.(winner);
    return href ? (
      <Link to={href} className={styles.winnerName}>
        {winner.name}
      </Link>
    ) : (
      <span className={styles.winnerName}>{winner.name}</span>
    );
  };

  // Ignora cliques em controles e o que borbulha dos portais (popover "+N", o próprio painel).
  const handleCardClick = (event: React.MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (!event.currentTarget.contains(target) || target.closest("a, button"))
      return;
    setDetailsOpen(true);
  };

  return (
    <article className={clsx(styles.card, className)} onClick={handleCardClick}>
      <header className={styles.header}>
        <span className={styles.icon} aria-hidden="true">
          <Icon size={20} />
        </span>
        <div className={styles.titles}>
          <h4>{award.name}</h4>
          {award.description && <p>{award.description}</p>}
        </div>
        {actions && <div className={styles.actions}>{actions}</div>}
      </header>

      {criteria && <span className={styles.meta}>{criteria.label}</span>}

      {award.winners.length === 0 ? (
        <p className={styles.empty}>Nenhum projeto premiado ainda.</p>
      ) : (
        <ul className={styles.winners}>
          {visible.map((winner) => (
            <li key={winner.projectId} className={styles.winner}>
              <ProjectCoverAvatar image={winner.image} size="sm" />
              {renderName(winner)}
              {renderScore(winner)}
            </li>
          ))}
        </ul>
      )}

      <footer className={styles.footer}>
        {hidden.length > 0 ? (
          <HoverOverflowListWrap
            items={hidden}
            getKey={(winner) => winner.projectId}
            renderItem={(winner) => (
              <span className={styles.overflowItem}>
                <ProjectCoverAvatar image={winner.image} size="sm" />
                <span className={styles.overflowName}>{winner.name}</span>
                {renderScore(winner)}
              </span>
            )}
            title="Outros premiados"
            placement="top-start"
            maxWidth={320}
            maxHeight={280}
            ariaLabel={`Mais ${pluralProjects(hidden.length)} premiados`}
          >
            <span className={styles.more}>
              +{pluralProjects(hidden.length)}
            </span>
          </HoverOverflowListWrap>
        ) : award.winners.length > 0 ? (
          <span className={styles.count}>
            {`${pluralProjects(award.winners.length)} premiado${award.winners.length === 1 ? "" : "s"}`}
          </span>
        ) : (
          <span />
        )}
        <button
          type="button"
          className={styles.detailsButton}
          onClick={() => setDetailsOpen(true)}
        >
          Ver detalhes
          <LuChevronRight size={14} aria-hidden="true" />
        </button>
      </footer>

      <AwardDetailsFloatingPanel
        isOpen={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        award={award}
        maxScore={maxScore}
        criteria={criteria}
        winnerHref={winnerHref}
      />
    </article>
  );
};

export default AwardCard;
