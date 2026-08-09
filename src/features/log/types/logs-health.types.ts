export type SystemHealthStatus = "stable" | "warning" | "critical";

export interface LogsHealthData {
  status: SystemHealthStatus;
  errorRatePct: number;
  avgTimeBetweenErrorsMin: number;
  last24hErrors: number;
  last24hWarns: number;
  uptimeHours: number;
  lastErrorAt: string;
}