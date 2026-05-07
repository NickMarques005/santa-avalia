import { LogsHealthData } from "@/shared/types/features/logs/logs-health.types";

export const mockLogsHealthData: LogsHealthData = {
  status: "warning",
  errorRatePct: 8,
  avgTimeBetweenErrorsMin: 42,
  last24hErrors: 9,
  last24hWarns: 15,
  uptimeHours: 312,
  lastErrorAt: "2025-05-04T14:32:00Z",
};