import { ReactNode } from "react";
import { MyEventsProvider } from "./MyEventsContext";
import { CreateEventPanelProvider } from "./CreateEventPanelContext";

export const EventProviderGroup = ({ children }: { children: ReactNode }) => (
  <MyEventsProvider>
    <CreateEventPanelProvider>
        {children}
    </CreateEventPanelProvider>
  </MyEventsProvider>
);
