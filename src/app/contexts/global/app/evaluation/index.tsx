import { ReactNode } from "react";
import { EvaluationRealtimeSync } from "./EvaluationRealtimeSync";

export const EvaluationProviderGroup = ({ children }: { children: ReactNode }) => (
    <>
        <EvaluationRealtimeSync />
        {children}
    </>
);
