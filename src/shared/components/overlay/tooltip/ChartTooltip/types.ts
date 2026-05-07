import { TooltipEntry } from "@/shared/types/components/tooltip.types";

export interface RechartsPayloadEntry {
    name: string;
    value: number | string;
    fill?: string;
    color?: string;
    payload: Record<string, unknown>;
    dataKey?: string;
    type?: string;
}

export interface ChartTooltipProps {
    active?: boolean;
    payload?: RechartsPayloadEntry[];
    label?: string;
    formatEntry?: (entry: RechartsPayloadEntry) => TooltipEntry;
}