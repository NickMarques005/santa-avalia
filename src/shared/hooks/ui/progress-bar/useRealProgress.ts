import { RealProgressConfig } from "@/shared/types/components/progress-bar.types";
import { useCallback, useRef } from "react";

export const useRealProgress = () => {
  const configRef = useRef<RealProgressConfig | null>(null);
  const currentStepRef = useRef(0);

  const initialize = useCallback((config: RealProgressConfig) => {
    configRef.current = config;
    currentStepRef.current = 0;

    // Inicia em 0%
    config.onUpdate(0, config.stepMessages?.[0]);
  }, []);

  const nextStep = useCallback((customMessage?: string) => {
    if (!configRef.current) {
      console.warn(
        "useRealProgress: não inicializado. Chame initialize() primeiro.",
      );
      return;
    }

    const { totalSteps, stepMessages, onUpdate } = configRef.current;

    currentStepRef.current++;
    const progress = (currentStepRef.current / totalSteps) * 100;

    // Usa mensagem customizada ou do mapa de mensagens
    const message = customMessage || stepMessages?.[currentStepRef.current];

    onUpdate(Math.min(progress, 100), message);
  }, []);

  const setStep = useCallback((step: number, customMessage?: string) => {
    if (!configRef.current) {
      console.warn(
        "useRealProgress: não inicializado. Chame initialize() primeiro.",
      );
      return;
    }

    const { totalSteps, stepMessages, onUpdate } = configRef.current;

    currentStepRef.current = Math.min(step, totalSteps);
    const progress = (currentStepRef.current / totalSteps) * 100;

    const message = customMessage || stepMessages?.[currentStepRef.current];

    onUpdate(Math.min(progress, 100), message);
  }, []);

  const complete = useCallback((customMessage?: string) => {
    if (!configRef.current) {
      console.warn(
        "useRealProgress: não inicializado. Chame initialize() primeiro.",
      );
      return;
    }

    const { totalSteps, stepMessages, onUpdate } = configRef.current;

    currentStepRef.current = totalSteps;
    const message = customMessage || stepMessages?.[totalSteps] || "Concluído!";

    onUpdate(100, message);
  }, []);

  const reset = useCallback(() => {
    currentStepRef.current = 0;
    configRef.current = null;
  }, []);

  return {
    initialize,
    nextStep,
    setStep,
    complete,
    reset,
    currentStep: currentStepRef.current,
  };
};
