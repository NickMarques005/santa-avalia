export type CompletionStatusKey = "completed" | "pending" | "absent";

export interface CompletionStatusConfig {
    key: CompletionStatusKey;
    label: string;
    color: string;
}

export interface CompletionSlice {
    key: CompletionStatusKey;
    value: number;
}