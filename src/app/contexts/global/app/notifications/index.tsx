import { ReactNode } from "react";
import { NotificationsProvider } from "./NotificationsContext";

export const NotificationsProviderGroup = ({ children }: { children: ReactNode }) => (
    <NotificationsProvider>
        {children}
    </NotificationsProvider>
);