const DAY_MS = 24 * 60 * 60 * 1000;

const plural = (days: number) => (days === 1 ? "1 dia" : `${days} dias`);

// "hoje" / "há 1 dia" / "há 3 dias" — quando o relatório foi para a lixeira.
export function formatRemovedAgo(deletedAtIso: string): string {
  const days = Math.max(0, Math.floor((Date.now() - new Date(deletedAtIso).getTime()) / DAY_MS));
  return days === 0 ? "hoje" : `há ${plural(days)}`;
}

// Dias que faltam para a purga automática (arredonda para cima: no último dia ainda é "1 dia").
export function daysUntilPurge(purgeAtIso: string): number {
  return Math.max(0, Math.ceil((new Date(purgeAtIso).getTime() - Date.now()) / DAY_MS));
}

// "hoje" / "em 1 dia" / "em 27 dias".
export function formatPurgeIn(purgeAtIso: string): string {
  const days = daysUntilPurge(purgeAtIso);
  return days === 0 ? "hoje" : `em ${plural(days)}`;
}
