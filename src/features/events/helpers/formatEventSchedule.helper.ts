// Fuso padrão dos eventos — o backend fixa "America/Sao_Paulo" (não existe seletor de fuso por
// evento) e devolve o valor em `publish-readiness.timezone`; este é só o fallback de exibição.
export const DEFAULT_EVENT_TIMEZONE = "America/Sao_Paulo";

export function getEventTimezoneLabel(timezone?: string | null): string {
  const tz = timezone || DEFAULT_EVENT_TIMEZONE;
  return tz === DEFAULT_EVENT_TIMEZONE ? "horário de Brasília" : tz;
}

// "29 de setembro de 2026 às 14:30" no fuso do evento — nunca no fuso do navegador, senão o
// organizador veria um horário diferente do que o agendador vai usar de fato.
export function formatEventScheduleDateTime(iso: string, timezone?: string | null): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: timezone || DEFAULT_EVENT_TIMEZONE,
  }).format(date);
}
