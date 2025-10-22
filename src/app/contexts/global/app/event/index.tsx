import { ReactNode } from "react";
import { MyEventsProvider } from "./MyEventsContext";
import { PendingEventsProvider } from "./PendingEventsContext";

export const EventProviderGroup = ({ children }: { children: ReactNode }) => (
    <MyEventsProvider>
        <PendingEventsProvider>
                {children}
        </PendingEventsProvider>
    </MyEventsProvider>
);