import type { ShowcaseEvent, ShowcaseSlot } from "../components/EventMarquee/types";
import { SHOWCASE_SLOTS_PER_ROW, SHOWCASE_TONES } from "../constants/showcaseEvents";

const rotate = <T,>(list: T[], by: number) => list.map((_, i) => list[(i + by) % list.length]);

// Fantasmas em posições diferentes por fileira para não alinharem na vertical
const ghostSlots = (row: number, ownCount: number) => {
  const first = (row * 3 + 2) % SHOWCASE_SLOTS_PER_ROW;
  if (ownCount >= 4) return new Set([first]);
  return new Set([first, (first + 4) % SHOWCASE_SLOTS_PER_ROW]);
};

// Eventos em rodízio pelas fileiras; cada fileira completa 8 posições
// repetindo os seus (com menos de 3 próprios ela cicla o conjunto inteiro,
// deslocado, para não repetir o mesmo card em sequência) e reserva 1 ou 2
// posições para o card "Seu evento aqui"
export const buildShowcaseRows = (events: ShowcaseEvent[], rowCount: number): ShowcaseSlot[][] =>
  Array.from({ length: rowCount }, (_, row) => {
    const own = events.filter((_, index) => index % rowCount === row);
    const pool = own.length >= 3 ? own : rotate(events, row);
    const ghosts = ghostSlots(row, own.length);
    let cursor = 0;

    return Array.from({ length: SHOWCASE_SLOTS_PER_ROW }, (_, slot): ShowcaseSlot => {
      const key = `${row}-${slot}`;
      if (ghosts.has(slot) || !pool.length) return { kind: "ghost", key };
      const event = pool[cursor % pool.length];
      cursor += 1;
      return { kind: "event", key, event, tone: (row * 2 + cursor) % SHOWCASE_TONES };
    });
  });
