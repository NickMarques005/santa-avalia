import { useEffect, useRef } from "react";
import { useTaskToast } from "@/shared/hooks/toast/useTaskToast";
import type { EventPublishReadinessCheck } from "@/features/events/types/event.readiness.types";

export interface UseSetupCompletionToastParams {
  eventId: string | null;
  checks: EventPublishReadinessCheck[];
  /** O backend já respondeu — sem isso a checklist não reflete o estado real e não há o que comparar. */
  isReady: boolean;
  /** Só acompanha enquanto o setup importa (evento ainda não publicado). */
  enabled: boolean;
}

// Avisa (toast) quando um requisito do "Setup do evento" passa de pendente para atendido — por
// qualquer membro, já que a checklist é refeita a cada mudança nos recursos do evento (socket +
// invalidações locais). A 1ª leitura de cada evento é só a linha de base (não notifica o que já
// estava atendido ao abrir a tela); depois compara requisito a requisito.
export function useSetupCompletionToast({
  eventId,
  checks,
  isReady,
  enabled,
}: UseSetupCompletionToastParams) {
  const { setupStepCompleted, setupStepsCompleted, setupCompleted } = useTaskToast();

  // useTaskToast recria as funções a cada render — o efeito lê sempre as mais recentes sem
  // depender delas (senão re-executaria a cada render).
  const toastsRef = useRef({ setupStepCompleted, setupStepsCompleted, setupCompleted });
  useEffect(() => {
    toastsRef.current = { setupStepCompleted, setupStepsCompleted, setupCompleted };
  });

  const baselineRef = useRef<{ eventId: string; satisfied: Map<string, boolean> } | null>(null);

  useEffect(() => {
    if (!eventId || !enabled) {
      baselineRef.current = null;
      return;
    }
    if (!isReady) return;

    const satisfied = new Map(checks.map((c) => [c.key, c.satisfied]));
    const previous = baselineRef.current;
    baselineRef.current = { eventId, satisfied };
    if (!previous || previous.eventId !== eventId) return;

    // Só conta quem estava explicitamente pendente antes (requisito que acabou de entrar na lista,
    // ex.: troca do modo de sessão, não é "concluído agora").
    const newlyDone = checks.filter((c) => c.satisfied && previous.satisfied.get(c.key) === false);
    if (newlyDone.length === 0) return;

    const toasts = toastsRef.current;
    if (checks.every((c) => c.satisfied)) toasts.setupCompleted();
    else if (newlyDone.length === 1) toasts.setupStepCompleted(newlyDone[0].label);
    else toasts.setupStepsCompleted(newlyDone.length);
  }, [eventId, enabled, isReady, checks]);
}

export default useSetupCompletionToast;
