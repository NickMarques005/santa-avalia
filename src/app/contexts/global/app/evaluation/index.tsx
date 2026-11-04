import { ReactNode } from "react";
import { CurrentEvaluationProvider } from "./CurrentEvaluationContext";
import { EvaluationRealtimeSync } from "./EvaluationRealtimeSync";

export const EvaluationProviderGroup = ({ children }: { children: ReactNode }) => (
    <CurrentEvaluationProvider>
        <EvaluationRealtimeSync />
        {children}
    </CurrentEvaluationProvider>
);
