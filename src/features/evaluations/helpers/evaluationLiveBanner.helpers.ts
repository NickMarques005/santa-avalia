const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

// "3h 20min" / "2d 4h" / "45min".
const formatSpan = (diff: number): string => {
  const days = Math.floor(diff / DAY_MS);
  const hours = Math.floor((diff % DAY_MS) / HOUR_MS);
  const minutes = Math.floor((diff % HOUR_MS) / MINUTE_MS);

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}min`;
  return `${Math.max(1, minutes)}min`;
};

// "Termina em 3h 20min" / "Termina em 2d 4h" / "Prazo encerrado".
export function formatEndsIn(endsAt: string | null | undefined, now: number): string | null {
  if (!endsAt) return null;
  const diff = new Date(endsAt).getTime() - now;
  if (Number.isNaN(diff)) return null;
  if (diff <= 0) return "Prazo encerrado";
  return `Termina em ${formatSpan(diff)}`;
}

// "Começa em 1d 4h" — evento agendado que está para começar.
export function formatStartsIn(startsAt: string | null | undefined, now: number): string | null {
  if (!startsAt) return null;
  const diff = new Date(startsAt).getTime() - now;
  if (Number.isNaN(diff)) return null;
  if (diff <= 0) return "Começando agora";
  return `Começa em ${formatSpan(diff)}`;
}
