import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import { CurrentEventViewContext } from "./CurrentEventViewContext";
import type { CurrentEventViewProviderProps } from "./types";
import { useEventViewService } from "@/shared/hooks/api/event/useEventViewService";

export const CurrentEventViewProvider: React.FC<
  CurrentEventViewProviderProps
> = ({ children }) => {
  const { slug: routeSlug } = useParams<{ slug?: string }>();
  const eventSlug = routeSlug ?? null;

  const { eventView, members, isLoading, isMembersLoading, error, refetch } =
    useEventViewService({ slug: eventSlug });

  const value = useMemo(
    () => ({
      eventSlug,
      eventView,
      members,
      isLoading,
      isMembersLoading,
      error,
      refetch,
    }),
    [
      eventSlug,
      eventView,
      members,
      isLoading,
      isMembersLoading,
      error,
      refetch,
    ],
  );

  return (
    <CurrentEventViewContext.Provider value={value}>
      {children}
    </CurrentEventViewContext.Provider>
  );
};

CurrentEventViewProvider.displayName = "CurrentEventViewProvider";
