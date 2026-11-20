import React from "react";
import clsx from "clsx";
import { LuTimer } from "react-icons/lu";
import { formatTimerMs, useEvaluationTimerClock } from "@/features/evaluations/hooks/useEvaluationTimerClock";
import type { EvaluationTimer } from "@/features/evaluations/types/evaluationTimer.types";
import styles from "./EvaluationStopwatchChip.module.scss";

interface EvaluationStopwatchChipProps {
  timer: EvaluationTimer | null | undefined;
  durationMinutes: number | null;
  /** Avaliação enviada/fechada: "Encerrado" com o tempo usado. */
  finished?: boolean;
  className?: string;
}

const STATE_LABEL = { running: "Cronômetro correndo", paused: "Cronômetro pausado" } as const;

// Versão compacta e só de leitura do cronômetro de uma avaliação (cards e linhas de avaliador): ícone + tempo
// restante, atualizando ao vivo. O controle fica na tela de avaliar. Nunca iniciado (ou sem "Tempo por projeto"): nada.
const EvaluationStopwatchChip: React.FC<EvaluationStopwatchChipProps> = ({ timer, durationMinutes, finished = false, className }) => {
  const clock = useEvaluationTimerClock(timer, durationMinutes ?? 0);
  if (!durationMinutes || !timer || clock.state === "idle") return null;

  const label = finished ? "Cronômetro encerrado" : clock.isExpired ? "Tempo esgotado" : STATE_LABEL[clock.state];
  const value = finished ? formatTimerMs(clock.elapsedMs) : clock.valueLabel;
  return (
    <span
      className={clsx(
        styles.chip,
        finished ? styles.finished : styles[clock.state],
        !finished && clock.isCritical && styles.critical,
        !finished && clock.isExpired && styles.expired,
        className,
      )}
      role="timer"
      title={`${label}: ${value}`}
      aria-label={`${label}: ${value}`}
    >
      <LuTimer size={12} aria-hidden="true" />
      {value}
    </span>
  );
};

export default EvaluationStopwatchChip;
