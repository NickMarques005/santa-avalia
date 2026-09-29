import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import { CurrentEventViewContext } from "./CurrentEventViewContext";
import type { CurrentEventViewProviderProps } from "./types";
import { useEventViewService } from "@/features/events/hooks/useEventViewService";

export const CurrentEventViewProvider: React.FC<
  CurrentEventViewProviderProps
> = ({ children }) => {
  const { id: routeId } = useParams<{ id?: string }>();
  const eventId = routeId ?? null;

  const { eventView, isLoading, error, refetch } = useEventViewService({
    id: eventId,
  });

  const value = useMemo(
    () => ({
      eventId,
      eventView,
      isLoading,
      error,
      refetch,
    }),
    [eventId, eventView, isLoading, error, refetch],
  );

  return (
    <CurrentEventViewContext.Provider value={value}>
      {children}
    </CurrentEventViewContext.Provider>
  );
};

CurrentEventViewProvider.displayName = "CurrentEventViewProvider";
