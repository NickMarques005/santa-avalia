import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { PUBLIC_EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { PublicEventItem, PublicEventsLanding } from "@/features/events/types/event.public.types";
import { publicEventKeys } from "@/features/events/services/public/publicEvent.keys";
import type { ShowcaseEvent } from "../components/EventMarquee/types";
import { SHOWCASE_LIMIT, SHOWCASE_MOCK } from "../constants/showcaseEvents";

// Já realizados primeiro, depois em andamento e próximos; sem repetir
const pickShowcase = (landing: PublicEventsLanding | undefined): ShowcaseEvent[] => {
  if (!landing) return [];
  const seen = new Set<string>();
  return [...landing.recent, ...landing.inProgress, ...landing.upcoming]
    .filter((event: PublicEventItem) => !seen.has(event.id) && seen.add(event.id))
    .slice(0, SHOWCASE_LIMIT)
    .map(({ id, name, imageUrl, slug }) => ({ id, name, imageUrl, slug }));
};

// Eventos das fileiras da CTA. A chamada vai SEM cookie (`credentials: "omit"`):
// a API pública responde como anônimo e só manda eventos de visibilidade
// pública, mesmo com alguém logado. Vazio ou erro caem no mock local.
// `events` null = ainda carregando
export const useShowcaseEvents = (enabled: boolean): { events: ShowcaseEvent[] | null; isMock: boolean } => {
  const query = useRequestQuery<Response<PublicEventsLanding>, ShowcaseEvent[]>(
    [...publicEventKeys.all, "cta-showcase"],
    { endpoint: PUBLIC_EVENT_ENDPOINTS.LANDING, credentials: "omit" },
    {
      enabled,
      staleTime: 1000 * 60 * 30,
      refetchOnWindowFocus: false,
      retry: shouldRetryPublicRequest,
      select: (res) => pickShowcase(res.data),
    },
  );

  if (query.isError || (query.isSuccess && query.data.length === 0)) {
    return { events: SHOWCASE_MOCK, isMock: true };
  }
  return { events: query.data ?? null, isMock: false };
};
