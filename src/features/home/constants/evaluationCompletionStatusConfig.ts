import { CompletionStatusConfig } from "../pages/OverviewPage/components/sections/EvaluationCompletionSection/types";

export const EVALUATION_COMPLETION_STATUS_CONFIG: CompletionStatusConfig[] = [
    { key: "completed", label: "Concluídas",      color: "#dc3232" },
    { key: "pending",   label: "Não respondidas", color: "#ac2b5a" },
    { key: "absent",    label: "Não compareceu",  color: "#dbdbdb" },
];