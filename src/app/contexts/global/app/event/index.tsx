import { ReactNode } from "react";
import { MyEventsProvider } from "./MyEventsContext";
import { CreateEventPanelProvider } from "./CreateEventPanelContext";
import { LiveEventsProvider } from "./LiveEventsContext";

export const EventProviderGroup = ({ children }: { children: ReactNode }) => (
  <MyEventsProvider>
    <LiveEventsProvider>
      <CreateEventPanelProvider>
          {children}
      </CreateEventPanelProvider>
    </LiveEventsProvider>
  </MyEventsProvider>
);
