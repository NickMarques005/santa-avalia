import { CountdownResult } from "@/shared/types/time/countdown.types";

export const DEFAULT_COUNTDOWN_TICK_INTERVAL = 1000;

export const defaultTimeMs = {
  second: 1000,
  minute: 60 * 1000,
  hour: 60 * 60 * 1000,
  day: 24 * 60 * 60 * 1000,
};

export function computeCountdown(targetTime: number | null | undefined): CountdownResult {
  const now = Date.now();
  const totalMs = targetTime ? Math.max(0, targetTime - now) : 0;
  const days = Math.floor(totalMs / defaultTimeMs.day);
  const hours = Math.floor((totalMs % defaultTimeMs.day) / defaultTimeMs.hour);
  const minutes = Math.floor((totalMs % defaultTimeMs.hour) / defaultTimeMs.minute);
  const seconds = Math.floor((totalMs % defaultTimeMs.minute) / defaultTimeMs.second);
  return {
    totalMs,
    days,
    hours,
    minutes,
    seconds,
    isFinished: totalMs <= 0,
  };
}

export function computeCountdownFromMillis(diffMs: number): CountdownResult {
  const isFinished = diffMs <= 0;
  if (isFinished) return { days: 0, hours: 0, minutes: 0, seconds: 0, isFinished: true };

  let s = Math.floor(diffMs / 1000);
  const days = Math.floor(s / (24 * 3600));
  s -= days * 24 * 3600;
  const hours = Math.floor(s / 3600);
  s -= hours * 3600;
  const minutes = Math.floor(s / 60);
  const seconds = s - minutes * 60;

  return { days, hours, minutes, seconds, isFinished: false };
}

/**
 * Converte um objeto Countdown em "parts" prontos para renderizar
 * ou retorna "Encerrado" se isFinished for true.
 */
export function getCountdownParts(c?: CountdownResult | null):
  | Array<{ value: number; label: string }>
  | "Encerrado"
  | null {
  if (!c) return null;
  if (c.isFinished) return "Encerrado";

  const parts: { value: number; label: string }[] = [];
  if (c.days) parts.push({ value: c.days, label: c.days === 1 ? "dia" : "dias" });
  if (c.hours) parts.push({ value: c.hours, label: c.hours === 1 ? "hora" : "horas" });
  if (c.minutes) parts.push({ value: c.minutes, label: c.minutes === 1 ? "min" : "mins" });
  parts.push({ value: c.seconds, label: c.seconds === 1 ? "seg" : "segs" });

  return parts;
}

export function getCountdownMobileParts(c?: CountdownResult | null):
  | Array<{ value: number; label: string }>
  | "Encerrado"
  | null {
  if (!c) return null;
  if (c.isFinished) return "Encerrado";

  return [
    { value: c.days, label: "D" },
    { value: c.hours, label: "H" },
    { value: c.minutes, label: "M" },
    { value: c.seconds, label: "S" },
  ];
}