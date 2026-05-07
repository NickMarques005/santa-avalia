import { useMemo, useState, useCallback } from "react";
import { LogLevel } from "@/shared/types/features/logs/log.types";
import {
  LogVolumeData,
  LogVolumePeriod,
  LogVolumeSummary,
} from "@/shared/types/features/logs/log-volume.types";
import { mockLogVolumeData } from "@/shared/mocks/adminLogVolumeMockData";

export type VolumePeriod = LogVolumePeriod;

export interface VolumeTrend {
  pct: number;
  direction: "up" | "down" | "flat";
}

export const PERIOD_OPTIONS: { label: string; value: VolumePeriod }[] = [
  { label: "Últimas 24h", value: "last24h" },
  { label: "Últimos 7 dias", value: "last7days" },
  { label: "Últimos 30 dias", value: "last30days" },
];

export const LEVEL_COLORS: Record<LogLevel, string> = {
  error: "#ef4444",
  warn: "#f59e0b",
  info: "#3b82f6",
  debug: "#94a3b8",
};

export const LEVEL_GRAD: Record<LogLevel, string> = {
  error: "errorGrad",
  warn: "warnGrad",
  info: "infoGrad",
  debug: "debugGrad",
};

function computeTrend(points: LogVolumeData[VolumePeriod]): VolumeTrend {
  if (points.length < 2) return { pct: 0, direction: "flat" };
  const half = Math.floor(points.length / 2);
  const sum = (slice: typeof points) =>
    slice.reduce((s, p) => s + p.error + p.warn + p.info + p.debug, 0);
  const prev = sum(points.slice(0, half));
  const curr = sum(points.slice(half));
  if (prev === 0) return { pct: 0, direction: "flat" };
  const pct = Math.round(((curr - prev) / prev) * 100);
  return {
    pct: Math.abs(pct),
    direction: pct > 0 ? "up" : pct < 0 ? "down" : "flat",
  };
}

export interface UseLogsVolumeReturn {
  period: VolumePeriod;
  handlePeriod: (v: string) => void;
  points: LogVolumeData[VolumePeriod];
  trend: VolumeTrend;
  summary: LogVolumeSummary;
}

export function useLogsVolumeBehavior(): UseLogsVolumeReturn {
  const [period, setPeriod] = useState<VolumePeriod>("last7days");

  const points = useMemo(() => mockLogVolumeData[period], [period]);

  const trend = useMemo(() => computeTrend(points), [points]);

  const summary = useMemo<LogVolumeSummary>(() => {
    const byLevel: Record<LogLevel, number> = { error: 0, warn: 0, info: 0, debug: 0 };
    let total = 0;
    for (const p of points) {
      byLevel.error += p.error;
      byLevel.warn  += p.warn;
      byLevel.info  += p.info;
      byLevel.debug += p.debug;
      total += p.error + p.warn + p.info + p.debug;
    }
    return { total, byLevel };
  }, [points]);

  const handlePeriod = useCallback((v: string) => setPeriod(v as VolumePeriod), []);

  return { period, handlePeriod, points, trend, summary };
}