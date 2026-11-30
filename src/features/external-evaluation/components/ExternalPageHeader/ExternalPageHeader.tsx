import React, { useState } from "react";
import clsx from "clsx";
import { LuChevronLeft, LuCircleHelp, LuUserRound } from "react-icons/lu";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import HelpDrawer from "@/features/documentation/components/HelpDrawer";
import useCountdown from "@/shared/hooks/time/countdown/useCountdown";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import timerStyles from "@/features/evaluations/components/_shared/EvaluationPageHeader/EvaluationTimerBadge.module.scss";
import ExternalMediaTile from "../ExternalMediaTile";
import type { ExternalContextView } from "../../types/externalEvaluation.types";
import styles from "./ExternalPageHeader.module.scss";

interface ExternalPageHeaderProps {
  /** Sem contexto (carregando, link inválido…) só a linha do logo + ajuda aparece. */
  context?: ExternalContextView | null;
  evaluatorName?: string;
  /** Na tela de responder: volta para a lista de projetos do convite. */
  onBack?: () => void;
}

const CRITICAL_MS = 15 * 60 * 1000;
const pad = (value: number) => String(value).padStart(2, "0");

/** Contagem até o fim do evento/apresentação — mesmo visual do timer da avaliação do membro. */
const ExternalDeadlineBadge: React.FC<{ endsAt: string; compact: boolean }> = ({
  endsAt,
  compact,
}) => {
  const {
    days,
    hours,
    minutes,
    seconds,
    isFinished,
    totalMs = 0,
  } = useCountdown(endsAt);
  const critical = !isFinished && totalMs <= CRITICAL_MS;
  const value = isFinished
    ? "Encerrado"
    : days > 0
      ? `${days}d ${pad(hours)}h`
      : `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  const label = isFinished
    ? "Prazo"
    : critical
      ? "Tempo esgotando"
      : "Avaliações encerram em";

  return (
    <div
      className={clsx(
        timerStyles.timerPill,
        compact && timerStyles.timerPillCompact,
        critical && timerStyles.timerPillCritical,
        isFinished && timerStyles.timerPillExpired,
      )}
      role="timer"
      title={`${label}: ${value}`}
    >
      <span className={timerStyles.clockDial} aria-hidden="true">
        <span className={timerStyles.clockHand} />
      </span>
      <div className={timerStyles.textStack}>
        {!compact && <span className={timerStyles.label}>{label}</span>}
        <span className={timerStyles.value}>{value}</span>
      </div>
    </div>
  );
};

/**
 * Cabeçalho das páginas do avaliador externo (magic link): logo + ajuda/contagem em cima e, embaixo,
 * o evento/apresentação do convite e quem está avaliando.
 */
const ExternalPageHeader: React.FC<ExternalPageHeaderProps> = ({
  context,
  evaluatorName,
  onBack,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const isEvent = context?.type !== "presentation";

  return (
    <header className={styles.header}>
      <HelpDrawer
        open={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        slug="avaliacoes/como-avaliar"
      />

      <div className={styles.top}>
        <div className={styles.topInner}>
          <WrapperLogoApp
            isLink={false}
            size={isMobileLargeDown ? "2.25rem" : "2.5rem"}
            radius="0.7rem"
            variant="default"
            showLabel={!isMobileLargeDown}
          />
          <div className={styles.topActions}>
            {context?.endsAt && !context.blocked && (
              <ExternalDeadlineBadge
                endsAt={context.endsAt}
                compact={isMobileLargeDown}
              />
            )}
            <IconToggleButton
              icon={LuCircleHelp}
              iconSize={20}
              ariaLabel="Ajuda sobre como avaliar"
              title="Ajuda"
              onClick={() => setIsHelpOpen(true)}
              variant="glass"
              radius="circle"
            />
          </div>
        </div>
      </div>

      {context && (
        <div className={styles.bottom}>
          <div className={styles.bottomInner}>
            {onBack && (
              <IconToggleButton
                icon={LuChevronLeft}
                iconSize={22}
                ariaLabel="Voltar aos projetos"
                title="Voltar aos projetos"
                onClick={onBack}
                variant="glass"
                radius="circle"
              />
            )}
            <ExternalMediaTile
              kind={isEvent ? "event" : "presentation"}
              src={context.imageUrl}
              size={isMobileLargeDown ? 52 : 64}
            />
            <div className={styles.contextText}>
              <span className={styles.kicker}>
                {isEvent ? "Evento" : "Apresentação"}
              </span>
              <h1 className={styles.contextName}>{context.name}</h1>
              {context.shortDescription && (
                <p className={styles.contextDescription}>
                  {context.shortDescription}
                </p>
              )}
            </div>
            {evaluatorName && (
              <div
                className={styles.evaluator}
                title={`Avaliando como ${evaluatorName}`}
              >
                <AvatarWrap
                  alt={evaluatorName}
                  icon={LuUserRound}
                  shape="circle"
                  size={32}
                  scheme="neutral"
                  variant="glass"
                />
                {!isMobileLargeDown && (
                  <span className={styles.evaluatorText}>
                    <span className={styles.evaluatorLabel}>
                      Avaliando como
                    </span>
                    <span className={styles.evaluatorName}>
                      {evaluatorName}
                    </span>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default ExternalPageHeader;
