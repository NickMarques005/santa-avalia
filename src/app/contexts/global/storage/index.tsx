import { ReactNode } from "react";
import { SessionStorageProvider } from "./SessionStorageContext";

export const StorageProviderGroup = ({ children }: { children: ReactNode }) => (
    <SessionStorageProvider>
        {children}
    </SessionStorageProvider>
);