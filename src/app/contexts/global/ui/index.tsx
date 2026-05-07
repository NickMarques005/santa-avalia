import { ReactNode } from "react";
import { ModalManagerProvider } from "./ModalManagerContext";
import { ResponsiveProvider } from "./ResponsiveContext";
import { AppLoadingProvider } from "./AppLoadingContext";
import { UnsavedDataProvider } from "./UnsavedDataContext";

export const UIProviderGroup = ({ children }: { children: ReactNode }) => (
    <ResponsiveProvider>
        <ModalManagerProvider>
            <AppLoadingProvider
                defaultPreventInteraction={true}
                defaultTimeout={30000}
            >
                <UnsavedDataProvider
                    enableBrowserWarning={true}
                    debug={import.meta.env.DEV} // Debug apenas em desenvolvimento
                >
                    {children}
                </UnsavedDataProvider>
            </AppLoadingProvider>
        </ModalManagerProvider>
    </ResponsiveProvider>
);