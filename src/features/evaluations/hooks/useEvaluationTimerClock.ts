import { useEffect, useMemo, useState } from "react";
import type { EvaluationTimer } from "@/features/evaluations/types/evaluationTimer.types";

export type EvaluationTimerState = "idle" | "running" | "paused";

const pad = (value: number) => String(value).padStart(2, "0");

/** mm:ss (ou h:mm:ss a partir de 1 h). */
export const formatTimerMs = (ms: number) => {
  const totalSeconds = Math.floor(Math.abs(ms) / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${pad(minutes)}:${pad(seconds)}`;
};

/**
 * Relógio do cronômetro de uma avaliação: soma o tempo desde que este estado chegou (um objeto novo a cada resposta
 * ou socket) enquanto roda, com tick de 1 s só nesse caso. Estourado = passou da duração (segue contando o excedente).
 */
export function useEvaluationTimerClock(timer: EvaluationTimer | null | undefined, durationMinutes: number) {
  const running = !!timer?.running;
  // Instante em que este estado chegou ao cliente — base da soma, sem depender do relógio do servidor.
  // `timer` é a dependência de propósito: cada objeto novo (resposta/socket) é um novo ponto de partida da soma.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const receivedAt = useMemo(() => Date.now(), [timer]);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!running) return;
    setNow(Date.now());
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [running, receivedAt]);

  const elapsedMs = timer ? timer.elapsedMs + (running ? Math.max(0, now - receivedAt) : 0) : 0;
  const durationMs = durationMinutes * 60_000;
  const remainingMs = durationMs - elapsedMs;
  const state: EvaluationTimerState = running ? "running" : elapsedMs > 0 ? "paused" : "idle";
  const isExpired = remainingMs <= 0;
  // Último minuto (ou último quinto, em tempos curtos) com o cronômetro correndo.
  const isCritical = running && !isExpired && remainingMs <= Math.min(60_000, durationMs * 0.2);

  return {
    state,
    elapsedMs,
    durationMs,
    remainingMs,
    isExpired,
    isCritical,
    progressPct: durationMs > 0 ? Math.min(100, (elapsedMs / durationMs) * 100) : 0,
    /** Restante, ou o excedente com "+" depois de estourar. */
    valueLabel: isExpired ? `+${formatTimerMs(-remainingMs)}` : formatTimerMs(remainingMs),
  };
}
