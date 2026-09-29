import React, { useEffect, useMemo, useState } from "react";
import { EvaluationTimerContext } from "./EvaluationTimerContext";
import { EvaluationTimerProviderProps } from "./types";
import { useEvaluationData } from "../EvaluationDataContext";

const CRITICAL_THRESHOLD_MS = 5 * 60 * 1000;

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
 */
export const EvaluationTimerProvider: React.FC<EvaluationTimerProviderProps> = ({ children }) => {
  const { bundle } = useEvaluationData();

  const deadline = useMemo(() => {
    if (!bundle) return null;
    return bundle.occurrence?.endsAt ?? bundle.event?.effectiveEndAt ?? null;
  }, [bundle]);

  const [now, setNow] = useState(() => Date.now());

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
    <EvaluationTimerContext.Provider value={{ deadline, timeRemainingLabel, isExpired, isCritical }}>
      {children}
    </EvaluationTimerContext.Provider>
  );
};

EvaluationTimerProvider.displayName = "EvaluationTimerProvider";
