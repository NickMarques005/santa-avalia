import { ReactNode } from "react";
import { MyEvaluationsProvider } from "./MyEvaluationsContext";
import { CurrentEvaluationProvider } from "./CurrentEvaluationContext";

export const EvaluationProviderGroup = ({ children }: { children: ReactNode }) => (
    <MyEvaluationsProvider>
        <CurrentEvaluationProvider>
            {children}
        </CurrentEvaluationProvider>
    </MyEvaluationsProvider>
);