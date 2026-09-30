interface EventEndFields {
  effectiveEndAt?: string | null;
  extendedEndAt?: string | null;
}

/**
 * Fim que vale para o evento: o prorrogado (`extendedEndAt`) quando posterior ao derivado do período
 * (`effectiveEndAt`). Espelha `getScheduledEndAt` do backend (Fase 2) — prorrogar nunca encurta, então um
 * `extendedEndAt` anterior ao período é ignorado. Use isto (e não `effectiveEndAt`) em contadores e rótulos
 * de "término" de eventos em andamento.
 */
export function getScheduledEndAt(event: EventEndFields | null | undefined): string | null {
  const base = event?.effectiveEndAt ?? null;
  const extended = event?.extendedEndAt ?? null;
  if (extended && (!base || Date.parse(extended) > Date.parse(base))) return extended;
  return base;
}

/** O organizador estendeu o fim do evento (o fim que vale é posterior ao do período). */
export function isEventEndExtended(event: EventEndFields | null | undefined): boolean {
  const base = event?.effectiveEndAt ?? null;
  return !!base && getScheduledEndAt(event) !== base;
}
