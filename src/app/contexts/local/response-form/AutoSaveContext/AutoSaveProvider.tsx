import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { AutoSaveContext } from "./AutoSaveContext";
import { AutoSaveProviderProps } from "./types";
import { AutoSaveStatus } from "@/features/form/types/form.response.types";
import { formatHourFromISOString } from "@/shared/utils/date/formatDate";
import { useResponseFormData } from "@/app/contexts/local/response-form/ResponseFormDataContext";
import { useResponseScoringData } from "@/app/contexts/local/response-form/ResponseScoringDataContext";

/**
 * Provider de salvamento automático do formulário
 */
export const AutoSaveProvider: React.FC<AutoSaveProviderProps> = ({
  isEnabled,
  onSave,
  debounceMs = 1500,
  children,
}) => {
  const { responses } = useResponseFormData();
  const { scoringData } = useResponseScoringData();

  const [status, setStatus] = useState<AutoSaveStatus>("idle");
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isSavingRef = useRef(false);

  useEffect(() => {
    if (!isEnabled) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Não agenda novo save se já está salvando
    if (isSavingRef.current) return;

    timeoutRef.current = setTimeout(async () => {
      const hasContent =
        Object.keys(responses).length > 0 ||
        Object.keys(scoringData).length > 0;

      if (!hasContent) return;

      try {
        isSavingRef.current = true;
        setStatus("saving");

        await onSave(responses, scoringData);

        setStatus("saved");
        setLastSavedAt(formatHourFromISOString(new Date().toISOString()));
        setTimeout(() => setStatus("idle"), 5000);
      } catch (error) {
        console.error("Erro ao salvar rascunho:", error);
        setStatus("error");
        setTimeout(() => setStatus("idle"), 3000);
      } finally {
        isSavingRef.current = false;
      }
    }, debounceMs);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isEnabled, responses, scoringData, onSave, debounceMs]);

  const forceSave = useCallback(async () => {
    if (!isEnabled || isSavingRef.current) return;

    try {
      isSavingRef.current = true;
      setStatus("saving");

      await onSave(responses, scoringData);

      setStatus("saved");
      setLastSavedAt(formatHourFromISOString(new Date().toISOString()));
      setTimeout(() => setStatus("idle"), 2000);
    } catch (error) {
      console.error("Erro ao forçar save:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    } finally {
      isSavingRef.current = false;
    }
  }, [isEnabled, responses, scoringData, onSave]);

  const value = useMemo(
    () => ({ isEnabled, status, lastSavedAt, forceSave }),
    [isEnabled, status, lastSavedAt, forceSave],
  );

  return (
    <AutoSaveContext.Provider value={value}>
      {children}
    </AutoSaveContext.Provider>
  );
};

AutoSaveProvider.displayName = "AutoSaveProvider";