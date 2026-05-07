import { useMemo, useState, useCallback } from "react";
import {
  SystemLog,
  LogLevel,
  LogContext,
} from "@/shared/types/features/logs/log.types";

export type AlertLevelFilter = "all" | LogLevel;
export type AlertContextFilter = "all" | LogContext;

export interface AlertLogsCounts {
  byLevel: Record<LogLevel, number>;
  byContext: Record<LogContext, number>;
  total: number;
}

export interface UseAlertLogsFilterReturn {
  filtered: SystemLog[];
  counts: AlertLogsCounts;
  levelFilter: AlertLevelFilter;
  contextFilter: AlertContextFilter;
  setLevelFilter: (v: AlertLevelFilter) => void;
  setContextFilter: (v: AlertContextFilter) => void;
  toggleLevel: (v: LogLevel) => void;
  toggleContext: (v: LogContext) => void;
}

const LEVEL_ORDER: Record<LogLevel, number> = {
  error: 0,
  warn: 1,
  info: 2,
  debug: 3,
};

export function useAlertLogsFilter(
  logs: SystemLog[],
  initialLevel: AlertLevelFilter = "all",
  initialContext: AlertContextFilter = "all",
): UseAlertLogsFilterReturn {
  const [levelFilter, setLevelFilter] =
    useState<AlertLevelFilter>(initialLevel);
  const [contextFilter, setContextFilter] =
    useState<AlertContextFilter>(initialContext);

  const toggleLevel = useCallback(
    (v: LogLevel) => setLevelFilter((prev) => (prev === v ? "all" : v)),
    [],
  );
  const toggleContext = useCallback(
    (v: LogContext) => setContextFilter((prev) => (prev === v ? "all" : v)),
    [],
  );

  const counts = useMemo<AlertLogsCounts>(() => {
    const byLevel: Record<LogLevel, number> = {
      error: 0,
      warn: 0,
      info: 0,
      debug: 0,
    };
    const byContext: Record<LogContext, number> = {
      form: 0,
      evaluation: 0,
      event: 0,
      solicitation: 0,
      user: 0,
      authentication: 0,
      notification: 0,
    };

    logs.forEach((l) => {
      byLevel[l.level] = (byLevel[l.level] ?? 0) + 1;
      byContext[l.context] = (byContext[l.context] ?? 0) + 1;
    });

    return { byLevel, byContext, total: logs.length };
  }, [logs]);

  const filtered = useMemo<SystemLog[]>(() => {
    let result = logs;

    if (levelFilter !== "all") {
      result = result.filter((l) => l.level === levelFilter);
    }

    if (contextFilter !== "all") {
      result = result.filter((l) => l.context === contextFilter);
    }

    return [...result].sort((a, b) => {
      const lvlDiff = LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level];
      if (lvlDiff !== 0) return lvlDiff;
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });
  }, [logs, levelFilter, contextFilter]);

  return {
    filtered,
    counts,
    levelFilter,
    contextFilter,
    setLevelFilter,
    setContextFilter,
    toggleLevel,
    toggleContext,
  };
}
