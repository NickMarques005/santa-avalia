import type { CountdownResult } from "@/shared/types/time/countdown.types";

const pad = (value: number) => String(Math.max(0, value)).padStart(2, "0");

// "HH:MM:SS" — dias entram nas horas (o relógio da sessão nunca passa de 1 dia,
// mas o countdown genérico separa `days`).
export function formatLiveClock(countdown?: CountdownResult): string {
  if (!countdown) return "--:--:--";
  const hours = countdown.days * 24 + countdown.hours;
  return `${pad(hours)}:${pad(countdown.minutes)}:${pad(countdown.seconds)}`;
}

// "08h00" — hora local do navegador.
export function formatLiveClockTime(iso: string): string {
  const date = new Date(iso);
  return `${pad(date.getHours())}h${pad(date.getMinutes())}`;
}

// "08h00 - 10h00" — janela de uma sessão, no fuso local do navegador.
export function formatLiveTimeRange(startsAt: string, endsAt: string): string {
  return `${formatLiveClockTime(startsAt)} - ${formatLiveClockTime(endsAt)}`;
}

// "03h59m" — versão compacta pro "Termina em" do header (sem segundos).
export function formatLiveDuration(countdown?: CountdownResult): string {
  if (!countdown) return "--";
  const hours = countdown.days * 24 + countdown.hours;
  return `${pad(hours)}h${pad(countdown.minutes)}m`;
}

// "21/09 · 08h00" — data + hora local, pros marcos de início/fim do evento.
export function formatLiveDateTime(iso: string): string {
  const date = new Date(iso);
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)} · ${pad(date.getHours())}h${pad(date.getMinutes())}`;
}

// "2d 04h" / "03h 12m" / "12m 08s" — só as 2 unidades mais significativas,
// pro chip compacto do header (não cabe o HH:MM:SS inteiro).
export function formatLiveCompactCountdown(countdown?: CountdownResult): string {
  if (!countdown) return "--";
  const parts = [
    { value: countdown.days, unit: "d" },
    { value: countdown.hours, unit: "h" },
    { value: countdown.minutes, unit: "m" },
    { value: countdown.seconds, unit: "s" },
  ];
  const first = parts.findIndex((part) => part.value > 0);
  const start = first === -1 ? parts.length - 1 : first;
  return parts
    .slice(start, start + 2)
    .map((part, index) => `${index === 0 ? part.value : pad(part.value)}${part.unit}`)
    .join(" ");
}
