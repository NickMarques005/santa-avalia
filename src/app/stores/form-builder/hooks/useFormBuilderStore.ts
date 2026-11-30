import { useFormBuilderStore as useStore } from "../index";
import { useEffect, useMemo, useRef, useState } from "react";
import type { AutoSaveStatus } from "@/features/form/types/form.response.types";
import { formatHourFromISOString } from "@/shared/utils/date/formatDate";

// Hook padrão de acesso ao Form Builder Store
export const useFormBuilderStore = useStore;

export const useFormBuilderChanges = () => {
  const isDirty = useStore((state) => state.ui.isDirty);
  const hasUnsavedChanges = useStore((state) => state.ui.hasUnsavedChanges);
  const lastSavedAt = useStore((state) => state.getLastSavedAt());

  return useMemo(
    () => ({ isDirty, hasUnsavedChanges, lastSavedAt }),
    [isDirty, hasUnsavedChanges, lastSavedAt],
  );
};

// Hook para status do badge de salvamento (idle/saving/saved/error)
export const useFormBuilderSaveStatus = (): {
  status: AutoSaveStatus;
  lastSavedAt: string | null;
} => {
  const isSaving = useStore((state) => state.ui.isSaving);
  const error = useStore((state) => state.ui.error);
  const lastSavedAtIso = useStore((state) => state.getLastSavedAt());

  const [status, setStatus] = useState<AutoSaveStatus>("idle");
  const wasSavingRef = useRef(false);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isSaving) {
      wasSavingRef.current = true;
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = null;
      }
      setStatus("saving");
      return;
    }

    // Só reage à transição saving -> idle (nunca salvou ainda nesta sessão)
    if (!wasSavingRef.current) return;
    wasSavingRef.current = false;

    setStatus(error ? "error" : "saved");
    hideTimeoutRef.current = setTimeout(
      () => setStatus("idle"),
      error ? 3000 : 4000,
    );
  }, [isSaving, error]);

  useEffect(
    () => () => {
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    },
    [],
  );

  return {
    status,
    lastSavedAt: lastSavedAtIso ? formatHourFromISOString(lastSavedAtIso) : null,
  };
};

/**
 * Hook para o indicador de "nova versão criada" — visível por alguns
 * segundos toda vez que `getLastVersionCreatedAt()` muda de valor (uma
 * versão foi de fato criada, não só reaproveitada/pulada pelo throttle de
 * 2h). Mesmo padrão de auto-hide de `useFormBuilderSaveStatus`, mas
 * disparado por MUDANÇA de valor em vez de uma transição de estado
 * booleana (não existe um "idle -> criando -> criado", só o timestamp final).
 */
export const useFormBuilderVersionStatus = (): { visible: boolean } => {
  const lastVersionCreatedAt = useStore((state) => state.getLastVersionCreatedAt());

  const [visible, setVisible] = useState(false);
  // Inicializa com o valor já presente no mount (em vez de `null`) — esse
  // timestamp é um módulo global, não escopado ao form aberto, então sem
  // isso qualquer entrada no builder após UMA versão já ter sido criada na
  // sessão (em qualquer form) disparava o badge na hora, sem uma versão
  // nova de fato ter sido criada agora.
  const lastSeenRef = useRef<string | null>(lastVersionCreatedAt);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!lastVersionCreatedAt || lastVersionCreatedAt === lastSeenRef.current) return;
    lastSeenRef.current = lastVersionCreatedAt;

    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    setVisible(true);
    hideTimeoutRef.current = setTimeout(() => setVisible(false), 4000);
  }, [lastVersionCreatedAt]);

  useEffect(
    () => () => {
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    },
    [],
  );

  return { visible };
};

// Hook para seleção (item ativo)
export const useFormBuilderSelection = () => {
  const selectedItem = useStore((state) => state.ui.selectedItem);
  const selectSection = useStore((state) => state.selectSection);
  const selectQuestion = useStore((state) => state.selectQuestion);
  const selectTitleDescription = useStore((state) => state.selectTitleDescription);
  const selectImage = useStore((state) => state.selectImage);
  const selectItem = useStore((state) => state.selectItem);
  const clearSelection = useStore((state) => state.clearSelection);

  return useMemo(
    () => ({
      selectedItem,
      selectSection,
      selectQuestion,
      selectTitleDescription,
      selectImage,
      selectItem,
      clearSelection,
    }),
    [selectedItem, selectSection, selectQuestion, selectTitleDescription, selectImage, selectItem, clearSelection],
  );
};