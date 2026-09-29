import { useCallback, useEffect, useRef } from "react";

// Tempo (ms) de toque e segure necessário pra disparar onLongPress, e
// distância (px) de tolerância de movimento do dedo antes de considerar que
// o gesto virou um scroll/drag (e não mais um long press).
const DEFAULT_DELAY = 500;
const DEFAULT_MOVE_THRESHOLD = 10;

// Depois que o long press dispara, alguns navegadores ainda emitem um click
// sintético logo após o touchend; outros suprimem esse click quando o toque
// foi muito longo. Mantemos a flag "consumível" por essa janela pra cobrir o
// primeiro caso, sem deixá-la "vazar" pro toque seguinte no segundo caso.
const CLICK_SUPPRESSION_WINDOW = 500;

export interface UseLongPressOptions {
  onLongPress: () => void;
  delay?: number;
  moveThreshold?: number;
  disabled?: boolean;
}

export interface UseLongPressResult {
  onTouchStart: (event: React.TouchEvent) => void;
  onTouchMove: (event: React.TouchEvent) => void;
  onTouchEnd: (event: React.TouchEvent) => void;
  onTouchCancel: (event: React.TouchEvent) => void;
  // Chame no handler de click: retorna true se o click atual é o
  // "eco" sintético de um long press já tratado (nesse caso, ignore o
  // click) - e zera a flag.
  consumeLongPress: () => boolean;
}

// Detecção genérica de "toque e segure", agnóstica de domínio - qualquer
// feature que precise de um gesto de long press em touch (ex: entrar em modo
// de seleção múltipla, como o Ctrl+click do desktop) pode reaproveitar.
export const useLongPress = (
  options: UseLongPressOptions,
): UseLongPressResult => {
  const {
    onLongPress,
    delay = DEFAULT_DELAY,
    moveThreshold = DEFAULT_MOVE_THRESHOLD,
    disabled = false,
  } = options;

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startPosRef = useRef<{ x: number; y: number } | null>(null);
  const firedRef = useRef(false);

  const clearPressTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const clearResetTimer = useCallback(() => {
    if (resetTimerRef.current !== null) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearPressTimer();
      clearResetTimer();
    };
  }, [clearPressTimer, clearResetTimer]);

  const onTouchStart = useCallback(
    (event: React.TouchEvent) => {
      if (disabled) return;
      const touch = event.touches[0];
      if (!touch) return;

      startPosRef.current = { x: touch.clientX, y: touch.clientY };
      firedRef.current = false;
      clearPressTimer();
      clearResetTimer();

      timerRef.current = setTimeout(() => {
        firedRef.current = true;
        timerRef.current = null;
        onLongPress();
      }, delay);
    },
    [disabled, delay, onLongPress, clearPressTimer, clearResetTimer],
  );

  const onTouchMove = useCallback(
    (event: React.TouchEvent) => {
      if (!startPosRef.current) return;
      const touch = event.touches[0];
      if (!touch) return;

      const dx = touch.clientX - startPosRef.current.x;
      const dy = touch.clientY - startPosRef.current.y;
      if (Math.hypot(dx, dy) > moveThreshold) {
        // Dedo se moveu demais - vira gesto de scroll, cancela o long press
        clearPressTimer();
      }
    },
    [moveThreshold, clearPressTimer],
  );

  const onTouchEnd = useCallback(() => {
    clearPressTimer();
    startPosRef.current = null;

    if (firedRef.current) {
      // Mantém a flag viva só até um eventual click sintético do próprio
      // gesto chegar e consumi-la (ver comentário de CLICK_SUPPRESSION_WINDOW)
      clearResetTimer();
      resetTimerRef.current = setTimeout(() => {
        firedRef.current = false;
        resetTimerRef.current = null;
      }, CLICK_SUPPRESSION_WINDOW);
    }
  }, [clearPressTimer, clearResetTimer]);

  const onTouchCancel = useCallback(() => {
    clearPressTimer();
    clearResetTimer();
    startPosRef.current = null;
    firedRef.current = false;
  }, [clearPressTimer, clearResetTimer]);

  const consumeLongPress = useCallback(() => {
    const wasFired = firedRef.current;
    firedRef.current = false;
    clearResetTimer();
    return wasFired;
  }, [clearResetTimer]);

  return {
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    onTouchCancel,
    consumeLongPress,
  };
};

export default useLongPress;
