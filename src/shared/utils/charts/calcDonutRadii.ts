import { DEFAULT_MAX_CHART_SIZE, DEFAULT_MIN_CHART_SIZE } from "@/shared/constants/charts/chart-donut.size";
import { DonutRadii } from "@/shared/types/charts/chart.donut.types";

export function calcDonutRadii(containerSizePx: number, minSize?: number, maxSize?: number): DonutRadii {
    const clamped = Math.min(Math.max(containerSizePx, minSize ?? DEFAULT_MIN_CHART_SIZE), maxSize ?? DEFAULT_MAX_CHART_SIZE);
    const outer = Math.floor((clamped / 2) * 0.85);
    const inner = Math.floor(outer * 0.70);
    return { inner, outer };
}