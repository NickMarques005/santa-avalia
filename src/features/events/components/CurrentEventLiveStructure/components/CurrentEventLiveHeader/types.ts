import type { EventLiveData } from "@/features/events/types/event.live.types";
import type { CountdownMode, CountdownResult } from "@/shared/types/time/countdown.types";
import type { Occurrence } from "@/shared/types/features/period/period.types";
import type { LiveSessionOverview } from "@/features/events/types/event.live.overview.types";

export type CurrentEventLiveHeaderProps = {
  event: EventLiveData | null;
  isLoading: boolean;
  // background animation do header — ver videos.liveEvent (RDN Evento em
  // Andamento §3.1.2). Sem ele, o fundo cai só no gradiente animado de CSS.
  videoSrc?: string;
};

// Tudo que as métricas do header (chips, cards, popovers) leem além do próprio
// evento — resolvido uma vez por useLiveHeaderMetrics e repassado pra baixo.
export type LiveHeaderMetrics = {
  mode: CountdownMode;
  countdown?: CountdownResult;
  // fração decorrida do evento (0→1)
  progress: number;
  currentSession: LiveSessionOverview | null;
  nextOccurrence: Occurrence | null;
};
