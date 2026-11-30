import React, { useRef, useState } from "react";
import clsx from "clsx";
import { LuCheck, LuPause, LuPlay, LuTimer } from "react-icons/lu";
import { formatTimerMs, useEvaluationTimerClock } from "@/features/evaluations/hooks/useEvaluationTimerClock";
import type { EvaluationTimer, EvaluationTimerAction } from "@/features/evaluations/types/evaluationTimer.types";
import EvaluationStopwatchPopover from "./EvaluationStopwatchPopover";
import TimerDigits from "@/shared/components/display/text/TimerDigits";
import styles from "./EvaluationStopwatchBadge.module.scss";

export interface EvaluationStopwatchBadgeProps {
  /** Projeto avaliado (título do popover). */
  projectName: string;
  timer: EvaluationTimer | null | undefined;
  durationMinutes: number;
  /** Unidade da duração no popover: "por projeto" (apresentação) ou "por avaliação" (evento). */
  durationUnit: string;
  /** Executa a ação no servidor (o chamador mostra o erro). */
  onAction: (action: EvaluationTimerAction) => Promise<void>;
  isPending: boolean;
  /** Iniciar/pausar/retomar: só o próprio avaliador. */
  canControl: boolean;
  /** Zerar: só gestão. */
  canReset: boolean;
  /** Avaliação enviada/fechada: "Encerrado" com o tempo usado, sem controles. */
  finished?: boolean;
  /** Motivo de não poder iniciar agora (ex.: não é a vez do projeto no modo "um por vez"); null = pode. */
  startBlockedReason?: string | null;
  /** Modo reduzido (sem legenda). */
  compact?: boolean;
  /** Link do rodapé do popover (ex.: voltar à apresentação). */
  footer?: React.ReactNode;
}

const STATE_LABEL = { idle: "Pronto para iniciar", running: "Tempo restante", paused: "Pausado" } as const;

/**
 * Cronômetro de uma avaliação (cabeçalho da tela de avaliar, evento ou apresentação) — mesmo visual da pílula do prazo
 * da sessão, com o cronômetro clicável (inicia/pausa) e o restante abrindo o popover com detalhe e controles. Passou do
 * tempo: segue contando o excedente ("+mm:ss"). Encerrado (enviada/evento encerrado): só o tempo usado.
 */
const EvaluationStopwatchBadge: React.FC<EvaluationStopwatchBadgeProps> = ({
  projectName,
  timer,
  durationMinutes,
  durationUnit,
  onAction,
  isPending,
  canControl,
  canReset,
  finished = false,
  startBlockedReason = null,
  compact = false,
  footer,
}) => {
  const clock = useEvaluationTimerClock(timer, durationMinutes);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);

  const run = (action: EvaluationTimerAction) => onAction(action);

  const isRunning = clock.state === "running";
  const toggleDisabled = finished || !canControl || isPending || (!isRunning && !!startBlockedReason);
  const toggleLabel = isRunning ? "Pausar cronômetro" : clock.state === "paused" ? "Retomar cronômetro" : "Iniciar cronômetro";
  const label = finished
    ? "Encerrado"
    : clock.isExpired
      ? "Tempo esgotado"
      : clock.isCritical
        ? "Tempo esgotando"
        : STATE_LABEL[clock.state];
  const value = finished ? formatTimerMs(clock.elapsedMs) : clock.valueLabel;

  return (
    <>
      <div
        ref={triggerRef}
        className={clsx(
          styles.timerPill,
          compact && styles.timerPillCompact,
          finished ? styles.state_finished : styles[`state_${clock.state}`],
          !finished && clock.isCritical && styles.timerPillCritical,
          !finished && clock.isExpired && clock.state !== "idle" && styles.timerPillExpired,
        )}
        role="timer"
        aria-live="polite"
      >
        <button
          type="button"
          className={styles.stopwatch}
          onClick={() => void run(isRunning ? "pause" : "start")}
          disabled={toggleDisabled}
          aria-label={toggleLabel}
          title={finished ? "Cronômetro encerrado" : !isRunning && startBlockedReason ? startBlockedReason : toggleLabel}
        >
          {/* O selo (play/pause) fica no canto do próprio círculo, sem invadir o texto ao lado. */}
          <LuTimer size={compact ? 15 : 17} color="#fff" aria-hidden="true" />
          <span className={styles.stopwatchBadge} aria-hidden="true">
            {finished ? <LuCheck size={8} /> : isRunning ? <LuPause size={8} /> : <LuPlay size={8} />}
          </span>
        </button>

        <button
          type="button"
          className={styles.textStack}
          onClick={() => setIsPopoverOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={isPopoverOpen}
          title={compact ? `${label}: ${value}` : undefined}
        >
          {!compact && <span className={styles.label}>{label}</span>}
          <span className={styles.value}>
            <TimerDigits value={value} />
          </span>
        </button>
      </div>

      <EvaluationStopwatchPopover
        isOpen={isPopoverOpen}
        onClose={() => setIsPopoverOpen(false)}
        triggerRef={triggerRef}
        projectName={projectName}
        timer={timer}
        clock={clock}
        durationMinutes={durationMinutes}
        durationUnit={durationUnit}
        canControl={canControl}
        canReset={canReset}
        finished={finished}
        startBlockedReason={startBlockedReason}
        isPending={isPending}
        onAction={(action) => void run(action)}
        footer={footer}
      />
    </>
  );
};

export default EvaluationStopwatchBadge;
