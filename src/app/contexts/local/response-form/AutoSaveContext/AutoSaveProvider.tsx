import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { AutoSaveContext } from "./AutoSaveContext";
import { AutoSaveProviderProps } from "./types";
import { AutoSaveStatus, FormResponses, FormScoringData } from "@/features/form/types/form.response.types";
import { formatHourFromISOString } from "@/shared/utils/date/formatDate";
import { useResponseFormData } from "@/app/contexts/local/response-form/ResponseFormDataContext";
import { useResponseScoringData } from "@/app/contexts/local/response-form/ResponseScoringDataContext";
import { requestToastService } from "@/resources/toast/requestToastService";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";

interface Snapshot {
  responses: FormResponses;
  scoringData: FormScoringData;
}

/**
 * Provider de salvamento automático do formulário
 *
 * - Debounce: o salvamento sai `debounceMs` depois da ÚLTIMA mudança.
 * - 1 requisição em voo por vez, com COALESCÊNCIA: o que mudou durante o voo não se perde — ao terminar com sucesso,
 *   se o estado atual já é outro, agenda mais um salvamento do ÚLTIMO estado (nunca uma fila de intermediários).
 * - Não salva o que não mudou: abrir a página sem digitar nada não dispara PATCH (o snapshot inicial conta como "salvo").
 * - Falha: tenta de novo sozinho (backoff de 2 s até 30 s, no máximo `MAX_RETRIES` vezes); o status fica em "error" até salvar.
 * - Sair: ao ocultar a aba, fechar a página ou desmontar, o que ainda não foi salvo sai na hora (sem esperar o debounce).
 */

const RETRY_BASE_MS = 2000;
const RETRY_MAX_MS = 30_000;
const MAX_RETRIES = 5;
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
  const retryCountRef = useRef(0);
  // O "voltar a idle" de um salvamento antigo não pode apagar o "salvando"/"erro" de um mais novo.
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Sempre o estado mais novo e o último que o servidor recebeu (inicialmente: o carregado — nada a salvar).
  const latestRef = useRef<Snapshot>({ responses, scoringData });
  latestRef.current = { responses, scoringData };
  const savedRef = useRef<Snapshot>({ responses, scoringData });
  const onSaveRef = useRef(onSave);
  onSaveRef.current = onSave;
  const isEnabledRef = useRef(isEnabled);
  isEnabledRef.current = isEnabled;

  const isDirty = () =>
    latestRef.current.responses !== savedRef.current.responses ||
    latestRef.current.scoringData !== savedRef.current.scoringData;

  const scheduleRef = useRef<() => void>(() => undefined);

  const save = useCallback(async (afterMs: number) => {
    if (isSavingRef.current) return;
    const snapshot = latestRef.current;
    try {
      isSavingRef.current = true;
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      setStatus("saving");

      await onSaveRef.current(snapshot.responses, snapshot.scoringData);

      savedRef.current = snapshot;
      retryCountRef.current = 0;
      setStatus("saved");
      setLastSavedAt(formatHourFromISOString(new Date().toISOString()));
      idleTimerRef.current = setTimeout(() => setStatus("idle"), afterMs);
    } catch (error) {
      // A avaliação deixou de existir (ex.: apresentação cancelada): não há onde salvar — sem aviso nem nova tentativa.
      if (error instanceof DefaultRequestError && error.status === 404) {
        savedRef.current = snapshot;
        setStatus("idle");
        return;
      }
      console.error("Erro ao salvar rascunho:", error);
      setStatus("error");
      // Só na 1ª falha da sequência: as novas tentativas automáticas não repetem o aviso (o footer segue mostrando o erro).
      if (retryCountRef.current === 0) {
        requestToastService.error("Não foi possível salvar suas respostas. Vamos tentar de novo automaticamente.");
      }
      if (isEnabledRef.current && retryCountRef.current < MAX_RETRIES) {
        const delay = Math.min(RETRY_BASE_MS * 2 ** retryCountRef.current, RETRY_MAX_MS);
        retryCountRef.current += 1;
        // Uma mudança nova troca este timer pelo debounce normal (o efeito abaixo limpa `timeoutRef`).
        timeoutRef.current = setTimeout(() => {
          if (isEnabledRef.current && isDirty()) void save(5000);
        }, delay);
      }
      return;
    } finally {
      isSavingRef.current = false;
    }
    // Mudou durante o voo ⇒ salva o último estado (depois do debounce normal).
    if (isEnabledRef.current && isDirty()) scheduleRef.current();
  }, []);

  scheduleRef.current = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(async () => {
      const { responses: current, scoringData: currentScoring } = latestRef.current;
      const hasContent = Object.keys(current).length > 0 || Object.keys(currentScoring).length > 0;
      if (!hasContent || !isDirty()) return;
      await save(5000);
    }, debounceMs);
  };

  useEffect(() => {
    if (!isEnabled) return;
    // Sem mudança desde o último salvamento (ex.: montagem, troca de identidade do onSave) não há o que agendar.
    if (!isDirty()) return;

    scheduleRef.current();

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isEnabled, responses, scoringData, debounceMs]);

  const forceSave = useCallback(async () => {
    if (!isEnabledRef.current || isSavingRef.current) return;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    await save(2000);
  }, [save]);

  const flushPending = useCallback(() => {
    if (!isEnabledRef.current || isSavingRef.current || !isDirty()) return;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    void save(2000);
  }, [save]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === "hidden") flushPending();
    };
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pagehide", flushPending);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pagehide", flushPending);
      flushPending();
    };
  }, [flushPending]);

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
