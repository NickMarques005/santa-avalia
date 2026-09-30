import { ReactNode } from "react";
import { NotificationsProvider } from "./NotificationsContext";
import { PushProvider } from "./PushContext";

export const NotificationsProviderGroup = ({ children }: { children: ReactNode }) => (
    <NotificationsProvider>
        <PushProvider>
            {children}
        </PushProvider>
    </NotificationsProvider>
);
