import type { PublicEventsLanding } from "@/features/events/types/event.public.types";

// Quantos eventos a caminho (os mais próximos) entram no hero; o resto fica no carrossel.
const HERO_UPCOMING_LIMIT = 3;

/** O que ocupa o topo da página. `null`: erro sem dados — o conteúdo já mostra o erro, não é "sem eventos". */
export type EventsLandingHeroKind = "loading" | "slider" | "fallback" | null;

/** Divide a landing entre hero (em andamento + a caminho mais próximos) e carrossel, e decide o topo. */
export function useEventsLandingHero(landing: PublicEventsLanding | undefined, isPending: boolean) {
  const allUpcoming = landing?.upcoming ?? [];
  const heroEvents = [...(landing?.inProgress ?? []), ...allUpcoming.slice(0, HERO_UPCOMING_LIMIT)];
  const upcomingEvents = allUpcoming.slice(HERO_UPCOMING_LIMIT);

  const heroKind: EventsLandingHeroKind = isPending
    ? "loading"
    : !landing
      ? null
      : heroEvents.length > 0
        ? "slider"
        : "fallback";

  return { heroKind, heroEvents, upcomingEvents };
}
