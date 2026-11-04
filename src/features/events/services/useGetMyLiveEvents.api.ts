import { useMemo } from "react";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { LiveEventCompactItem } from "@/features/events/types/live-event.types";

export const MY_LIVE_EVENTS_QUERY_KEY = ["events", "my", "live"] as const;

// Com evento ao vivo o card mostra "N ativos agora" (presença) — vale atualizar de tempos em tempos.
const LIVE_REFRESH_MS = 60_000;
// Sem evento ao vivo quem avisa é o socket (`live-events:changed`); isto cobre o que ele não avisa
// (ex.: usuário adicionado a um evento que já está em andamento) e o socket fora do ar.
const IDLE_REFRESH_MS = 3 * 60_000;

/** Item cru de `GET /events/me/live` (imagem vem como `imageUrl`, igual aos demais DTOs de listagem). */
interface LiveEventApiItem extends Omit<LiveEventCompactItem, "image" | "description" | "endsAt"> {
  imageUrl?: string | null;
  endsAt?: string | null;
  description?: string | null;
}

const mapLiveEvent = ({ imageUrl, description, endsAt, ...rest }: LiveEventApiItem): LiveEventCompactItem => ({
  ...rest,
  description: description ?? undefined,
  image: imageUrl ?? undefined,
  endsAt: endsAt ?? undefined,
});

export function useGetMyLiveEvents({ enabled = true }: { enabled?: boolean } = {}) {
  const query = useRequestQuery<Response<LiveEventApiItem[]>>(
    [...MY_LIVE_EVENTS_QUERY_KEY],
    { endpoint: EVENT_ENDPOINTS.GET_MY_LIVE_EVENTS },
    {
      enabled,
      staleTime: 30_000,
      refetchInterval: (q) => ((q.state.data?.data?.length ?? 0) > 0 ? LIVE_REFRESH_MS : IDLE_REFRESH_MS),
      // Sem polling com a aba escondida; ao voltar, o refetchOnWindowFocus do wrapper atualiza.
      refetchIntervalInBackground: false,
    },
  );

  const liveEvents = useMemo(() => (query.data?.data ?? []).map(mapLiveEvent), [query.data]);

  return { liveEvents, isLoading: query.isLoading };
}
