import { useCallback, useEffect, useRef } from "react";
import { NotificationData } from "@/shared/types/features/notification/notification.types";

const AUTO_READ_DEBOUNCE_MS = 800;

interface UseNotificationAutoReadParams {
  notifications: NotificationData[];
  onMarkBatchAsRead: (ids: string[]) => void;
}

/**
 * Detecta notificações visíveis no viewport (via índices do VirtualizedList)
 * e marca automaticamente como lidas aquelas que não requerem ação manual.
 * Usa buffer + debounce para agrupar múltiplas entradas num único request batch.
 */
export function useNotificationAutoRead({
  notifications,
  onMarkBatchAsRead,
}: UseNotificationAutoReadParams) {
  const pendingBatchRef = useRef<Set<string>>(new Set());
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flushBatch = useCallback(() => {
    if (pendingBatchRef.current.size === 0) return;
    const ids = Array.from(pendingBatchRef.current);
    pendingBatchRef.current.clear();
    onMarkBatchAsRead(ids);
  }, [onMarkBatchAsRead]);

  const handleVisibleItemsChange = useCallback(
    (indices: number[]) => {
      let hasNew = false;
      for (const index of indices) {
        const notification = notifications[index];
        if (
          notification &&
          !notification.read &&
          !notification.requiresAction
        ) {
          if (!pendingBatchRef.current.has(notification.id)) {
            pendingBatchRef.current.add(notification.id);
            hasNew = true;
          }
        }
      }
      if (!hasNew) return;
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = setTimeout(flushBatch, AUTO_READ_DEBOUNCE_MS);
    },
    [notifications, flushBatch],
  );

  // Limpa timer ao desmontar
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  return { handleVisibleItemsChange };
}
