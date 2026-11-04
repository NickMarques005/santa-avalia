import { useMemo } from "react";
import { useGetMyEvents } from "@/features/events/services/useGetMyEvents.api";
import type { MyEventItem } from "@/features/events/types/event.item.types";

// Teto de cada consulta — a lista é um seletor com busca local; quem tiver mais
// eventos encerrados que isso encontra os mais recentes primeiro.
const LIMIT = 50;

// Eventos em que a geração manual de relatório é permitida (RDN §5.2: encerrado
// ou concluído). `GET /events` só filtra um status por vez, então são duas
// consultas mescladas, mais recentes primeiro.
export function useFinishedEvents() {
  const closed = useGetMyEvents({ status: "closed", limit: LIMIT });
  const completed = useGetMyEvents({ status: "completed", limit: LIMIT });
  const closedData = closed.data;
  const completedData = completed.data;

  const events = useMemo<MyEventItem[]>(() => {
    const all = [closedData, completedData].flatMap(
      (data) => data?.pages.flatMap((page) => page.data ?? []) ?? [],
    );
    return all.sort((a, b) => (b.endDate ?? "").localeCompare(a.endDate ?? ""));
  }, [closedData, completedData]);

  return {
    events,
    isLoading: closed.isLoading || completed.isLoading,
    isError: closed.isError && completed.isError,
  };
}
