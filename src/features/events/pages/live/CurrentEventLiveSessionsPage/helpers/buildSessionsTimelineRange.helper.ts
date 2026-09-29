import type { Occurrence } from "@/shared/types/features/period/period.types";

const MS_PER_MINUTE = 60_000;
const MIN_SPAN_MINUTES = 120;
// Respiro de UMA marcação da régua (ver `timeAxis: { scale: "minute", step:
// 15 }` em LiveSessionsTimeline) antes do primeiro e depois do último
// horário com card — ex: primeiro card às 08:00 mostra a marcação das
// 07:45, último card terminando às 17:00 mostra a marcação das 17:15. Isso
// substitui um `margin` que era aplicado via CSS no `.vis-group`: como esse
// margin só deslocava a caixa dos cards sem mexer na régua (que continuava
// alinhada ao range "cru"), card e horário ficavam fora de sincronia. Fazer
// esse respiro fazendo parte do próprio range resolve isso na raiz.
const EDGE_PADDING_MINUTES = 15;

export interface SessionsTimelineRange {
  rangeStartMs: number;
  rangeEndMs: number;
}

function floorToHour(ms: number): number {
  const d = new Date(ms);
  d.setMinutes(0, 0, 0);
  return d.getTime();
}

function ceilToHour(ms: number): number {
  const floored = floorToHour(ms);
  return floored === ms ? ms : floored + 60 * MS_PER_MINUTE;
}

// Janela de tempo (arredondada pra hora cheia) que cobre todas as sessões do
// dia selecionado — vira o min/max/start/end passado pro vis-timeline (ver
// LiveSessionsTimeline). A régua, o zoom de escala e o posicionamento dos
// cards ficam por conta do próprio vis-timeline a partir dessa janela.
export function buildSessionsTimelineRange(occurrences: Occurrence[], now: Date): SessionsTimelineRange {
  if (occurrences.length === 0) {
    const rangeStartMs = floorToHour(now.getTime());
    return { rangeStartMs, rangeEndMs: rangeStartMs + MIN_SPAN_MINUTES * MS_PER_MINUTE };
  }

  const starts = occurrences.map((o) => Date.parse(o.startsAt));
  const ends = occurrences.map((o) => Date.parse(o.endsAt));
  const edgePaddingMs = EDGE_PADDING_MINUTES * MS_PER_MINUTE;

  const rangeStartMs = floorToHour(Math.min(...starts)) - edgePaddingMs;
  let rangeEndMs = ceilToHour(Math.max(...ends)) + edgePaddingMs;
  if (rangeEndMs - rangeStartMs < MIN_SPAN_MINUTES * MS_PER_MINUTE) {
    rangeEndMs = rangeStartMs + MIN_SPAN_MINUTES * MS_PER_MINUTE;
  }

  return { rangeStartMs, rangeEndMs };
}

export default buildSessionsTimelineRange;
