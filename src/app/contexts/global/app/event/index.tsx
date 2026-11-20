import { ReactNode } from "react";
import { CreateEventPanelProvider } from "./CreateEventPanelContext";
import { LiveEventsProvider } from "./LiveEventsContext";

export const EventProviderGroup = ({ children }: { children: ReactNode }) => (
  <LiveEventsProvider>
    <CreateEventPanelProvider>
      {children}
    </CreateEventPanelProvider>
  </LiveEventsProvider>
);
