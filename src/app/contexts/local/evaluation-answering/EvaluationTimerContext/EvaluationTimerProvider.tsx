import React, { useEffect, useMemo, useState } from "react";
import { EvaluationTimerContext } from "./EvaluationTimerContext";
import { EvaluationTimerProviderProps } from "./types";
import { useEvaluationData } from "../EvaluationDataContext";
import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";

const CRITICAL_THRESHOLD_MS = 5 * 60 * 1000;

// Avaliação encerrada (enviada, anulada ou ausente): não há mais prazo correndo.
const CLOSED_STATUSES: ReadonlySet<EvaluationStatus> = new Set(["completed", "not_evaluated", "no_show"]);

function formatDuration(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return hours > 0 ? `${pad(hours)}:${pad(minutes)}:${pad(seconds)}` : `${pad(minutes)}:${pad(seconds)}`;
}

/**
 * Deadline do "tempo restante": fim da sessão (Occurrence) vinculada ao
 * FormAssignment da avaliação; se não há sessão vinculada (vínculo livre),
 * cai pro fim efetivo do evento em andamento. Decisão confirmada com o
 * usuário — ver plano da feature.
 *
 * Passada a sessão, a avaliação continua respondível até o fim do evento (atrasada, `isLate`): o prazo passa a
 * ser o fim do evento e o "esgotado" só vale quando ele acaba de verdade.
 */
export const EvaluationTimerProvider: React.FC<EvaluationTimerProviderProps> = ({ children }) => {
  const { bundle } = useEvaluationData();

  const { sessionEnd, eventEnd } = useMemo(() => {
    if (!bundle || CLOSED_STATUSES.has(bundle.evaluation.status)) return { sessionEnd: null, eventEnd: null };
    return { sessionEnd: bundle.occurrence?.endsAt ?? null, eventEnd: bundle.event?.effectiveEndAt ?? null };
  }, [bundle]);

  const [now, setNow] = useState(() => Date.now());

  const isLate = !!sessionEnd && !!eventEnd && now >= Date.parse(sessionEnd) && now < Date.parse(eventEnd);
  const deadline = isLate ? eventEnd : (sessionEnd ?? eventEnd);

  useEffect(() => {
    if (!deadline) return;
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [deadline]);

  const { timeRemainingLabel, isExpired, isCritical } = useMemo(() => {
    if (!deadline) {
      return { timeRemainingLabel: null, isExpired: false, isCritical: false };
    }

    const remainingMs = Date.parse(deadline) - now;

    return {
      timeRemainingLabel: formatDuration(remainingMs),
      isExpired: remainingMs <= 0,
      isCritical: remainingMs > 0 && remainingMs <= CRITICAL_THRESHOLD_MS,
    };
  }, [deadline, now]);

  return (
    <EvaluationTimerContext.Provider value={{ deadline, timeRemainingLabel, isExpired, isLate, isCritical }}>
      {children}
    </EvaluationTimerContext.Provider>
  );
};

EvaluationTimerProvider.displayName = "EvaluationTimerProvider";
