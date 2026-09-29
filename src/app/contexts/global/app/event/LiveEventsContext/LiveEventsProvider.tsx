import React, { useMemo } from "react";
import { LiveEventsContext } from "./LiveEventsContext";
import { mockLiveEvents } from "@/shared/mocks/liveEventsMockData";

export const LiveEventsProvider = ({ children }: { children: React.ReactNode }) => {
  const liveEvents = mockLiveEvents;
  const isLoading = false;

  const notificationCount = useMemo(
    () => liveEvents.filter((event) => event.status === "in_progress").length,
    [liveEvents],
  );

  const value = useMemo(
    () => ({ liveEvents, isLoading, notificationCount }),
    [liveEvents, isLoading, notificationCount],
  );

  return (
    <LiveEventsContext.Provider value={value}>
      {children}
    </LiveEventsContext.Provider>
  );
};
