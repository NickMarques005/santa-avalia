import { ReactNode } from "react";
import { MyEvaluationsProvider } from "./MyEvaluationsContext";

export const EvaluationProviderGroup = ({ children }: { children: ReactNode }) => (
    <MyEvaluationsProvider>
                {children}
    </MyEvaluationsProvider>
);