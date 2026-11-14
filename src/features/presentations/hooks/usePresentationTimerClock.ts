import { useEffect, useState } from "react";
import type { PresentationProjectTimer } from "@/features/presentations/types/presentation.types";

export type PresentationTimerState = "idle" | "running" | "paused";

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
 * Relógio de um cronômetro de projeto: soma o tempo desde que o cliente recebeu o estado (`syncedAt`) enquanto roda,
 * com tick de 1 s só nesse caso. Estourado = passou da duração (o cronômetro segue contando o excedente).
 */
export function usePresentationTimerClock(timer: PresentationProjectTimer | null | undefined, durationMinutes: number) {
  const running = !!timer?.running;
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!running) return;
    setNow(Date.now());
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [running, timer?.syncedAt]);

  const elapsedMs = timer ? timer.elapsedMs + (running && timer.syncedAt ? Math.max(0, now - timer.syncedAt) : 0) : 0;
  const durationMs = durationMinutes * 60_000;
  const remainingMs = durationMs - elapsedMs;
  const state: PresentationTimerState = running ? "running" : elapsedMs > 0 ? "paused" : "idle";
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
