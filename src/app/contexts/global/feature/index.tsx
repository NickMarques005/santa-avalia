import { ReactNode } from "react";
import { PrintProvider } from "./PrintContext";

export const FeatureProviderGroup = ({ children }: { children: ReactNode }) => (
    <PrintProvider>
        {children}
    </PrintProvider>
);