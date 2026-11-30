import { useCallback, useEffect, useMemo, useState } from "react";
import { useGetLiveAlerts } from "@/features/events/subfeatures/live/services";
import type { LiveAlert } from "@/features/events/types/event.live.alerts.types";

const SEVERITY_ORDER: Record<LiveAlert["severity"], number> = { critical: 0, warning: 1 };

const storageKey = (eventId: string) => `santa-avalia:live-alerts-dismissed:${eventId}`;

// Dispensas lembradas só neste navegador (conveniência por visualizador) — localStorage pode falhar (aba
// anônima, dados bloqueados), então tudo é try/catch e a tela funciona sem ele.
const readDismissed = (eventId: string): string[] => {
  try {
    const raw = window.localStorage.getItem(storageKey(eventId));
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
};

const writeDismissed = (eventId: string, ids: string[]) => {
  try {
    window.localStorage.setItem(storageKey(eventId), JSON.stringify(ids));
  } catch {
    // sem persistência: a dispensa vale só até recarregar a página
  }
};

// Alertas do painel do live (críticos primeiro). O `id` de cada alerta é estável enquanto a condição existir,
// então uma dispensa só volta a aparecer se o alerta sumir e ressurgir (id novo ou ausente da leitura).
// Só avisos (`warning`) podem ser dispensados — crítico fica até ser resolvido.
export function useLiveEventAlerts(eventId: string | undefined, enabled: boolean) {
  const query = useGetLiveAlerts({ eventId, enabled });
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);

  useEffect(() => {
    setDismissedIds(eventId ? readDismissed(eventId) : []);
  }, [eventId]);

  const alerts = useMemo(
    () =>
      [...(query.data?.data?.alerts ?? [])].sort(
        (a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity],
      ),
    [query.data?.data?.alerts],
  );

  // Esquece dispensas de alertas que já não existem — se a condição voltar, é um alerta novo.
  useEffect(() => {
    if (!eventId || !query.data?.data) return;
    const live = new Set(alerts.map((alert) => alert.id));
    const kept = dismissedIds.filter((id) => live.has(id));
    if (kept.length !== dismissedIds.length) {
      setDismissedIds(kept);
      writeDismissed(eventId, kept);
    }
  }, [alerts, dismissedIds, eventId, query.data?.data]);

  const dismiss = useCallback(
    (alertId: string) => {
      if (!eventId) return;
      setDismissedIds((current) => {
        if (current.includes(alertId)) return current;
        const next = [...current, alertId];
        writeDismissed(eventId, next);
        return next;
      });
    },
    [eventId],
  );

  const visibleAlerts = useMemo(
    () => alerts.filter((alert) => alert.severity === "critical" || !dismissedIds.includes(alert.id)),
    [alerts, dismissedIds],
  );

  return {
    alerts: visibleAlerts,
    presenceAvailable: query.data?.data?.presenceAvailable ?? true,
    isLoading: query.isLoading,
    isError: query.isError,
    dismiss,
  };
}
