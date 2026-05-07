import { ReactNode } from "react";
import { SessionStorageProvider } from "./SessionStorageContext";
import { LocalStorageProvider } from "./LocalStorageContext";

export const StorageProviderGroup = ({ children }: { children: ReactNode }) => (
    <LocalStorageProvider>
        <SessionStorageProvider>
            {children}
        </SessionStorageProvider>
    </LocalStorageProvider>
);