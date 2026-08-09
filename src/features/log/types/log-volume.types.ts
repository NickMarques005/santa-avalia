import { LogLevel } from "./log.types";

export interface LogVolumePoint {
  label: string;
  error: number;
  warn: number;
  info: number;
  debug: number;
}

export interface LogVolumeData {
  last24h: LogVolumePoint[];
  last7days: LogVolumePoint[];
  last30days: LogVolumePoint[];
}

export type LogVolumePeriod = keyof LogVolumeData;

export interface LogVolumeSummary {
  total: number;
  byLevel: Record<LogLevel, number>;
}
