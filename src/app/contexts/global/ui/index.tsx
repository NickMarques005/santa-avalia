import { ReactNode } from "react";
import { ModalManagerProvider } from "./ModalManagerContext";
import { ResponsiveProvider } from "./ResponsiveContext";

export const UIProviderGroup = ({ children }: { children: ReactNode }) => (
    <ResponsiveProvider>
        <ModalManagerProvider>
            {children}
        </ModalManagerProvider>
    </ResponsiveProvider>
);