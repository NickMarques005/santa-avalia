import { recentlyEditedEventsMock } from "@/shared/mocks/recentlyEventsMockData";
import { RecentlyEditedEventItem } from "@/shared/types/features/event/event.item.types";
import { useState, useEffect } from "react";

interface UseRecentlyEditedEventsReturn {
    events: RecentlyEditedEventItem[];
    isLoading: boolean;
}

/**
 * Busca os últimos eventos editados pelo usuário autenticado.
 * Substituir mock por: GET /events/recently-edited
 */
export function useRecentlyEditedEvents(): UseRecentlyEditedEventsReturn {
    const [events, setEvents] = useState<RecentlyEditedEventItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        Promise.resolve(recentlyEditedEventsMock).then((data) => {
            setEvents(data);
            setIsLoading(false);
        });
    }, []);

    return { events, isLoading };
}