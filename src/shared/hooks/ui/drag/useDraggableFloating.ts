import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type React from "react";
import {
  getFloatingObstacleInsets,
  subscribeFloatingObstacles,
} from "@/shared/lib/floating/floatingObstacles";

export type FloatingSide = "left" | "right";

/** Posição salva: a borda (o x sempre encosta nela) + a altura relativa ao espaço livre (0 = topo, 1 = base). */
export interface FloatingPosition {
  side: FloatingSide;
  yRatio: number;
}

export interface UseDraggableFloatingOptions {
  /** Chave do localStorage onde a posição fica salva; sem ela, a posição vive só em memória. */
  storageKey?: string;
  defaultPosition?: FloatingPosition;
  /** Px que o ponteiro precisa andar pra virar arraste (abaixo disso é clique). */
  threshold?: number;
  /** Px por seta no teclado (vertical). */
  keyboardStep?: number;
  /** Folga entre o widget e um obstáculo (header, sidebar, bottom nav). */
  obstacleGap?: number;
}

const DEFAULT_POSITION: FloatingPosition = { side: "left", yRatio: 1 };

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

function readStored(key: string | undefined): FloatingPosition | null {
  if (!key) return null;
  try {
    const raw = JSON.parse(localStorage.getItem(key) ?? "null");
    if ((raw?.side === "left" || raw?.side === "right") && typeof raw.yRatio === "number") {
      return { side: raw.side, yRatio: clamp(raw.yRatio, 0, 1) };
    }
  } catch {
    // storage bloqueado/corrompido: cai no default
  }
  return null;
}

function writeStored(key: string | undefined, pos: FloatingPosition) {
  if (!key) return;
  try {
    localStorage.setItem(key, JSON.stringify(pos));
  } catch {
    // sem storage a posição só não persiste
  }
}

/**
 * Widget flutuante arrastável (estilo PiP): segue o ponteiro via `transform` sem re-render, e ao soltar
 * gruda na borda horizontal mais próxima. A área permitida é o padding box de `boundsRef` (o container
 * fixo que já desconta margem, safe areas e insets via CSS). Só o fim do arraste vira state.
 */
export function useDraggableFloating<T extends HTMLElement = HTMLDivElement>({
  storageKey,
  defaultPosition = DEFAULT_POSITION,
  threshold = 6,
  keyboardStep = 24,
  obstacleGap = 12,
}: UseDraggableFloatingOptions = {}) {
  const ref = useRef<T>(null);
  const boundsRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<FloatingPosition>(
    () => readStored(storageKey) ?? defaultPosition,
  );
  const positionRef = useRef(position);
  positionRef.current = position;
  // Clique que vem logo depois de um arraste não deve acionar o conteúdo.
  const suppressClickRef = useRef(false);

  /**
   * `base`: área da viewport (padding do bounds: margem + safe area + insets do consumidor) — referência do
   * `yRatio` salvo, pra posição não "andar" quando um header aparece/some. Os limites de fato (min/max) ainda
   * descontam os obstáculos registrados: eles só empurram o widget quando haveria colisão.
   */
  const getLimits = useCallback(() => {
    const el = ref.current;
    const bounds = boundsRef.current;
    if (!el || !bounds) return null;
    const cs = getComputedStyle(bounds);
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const baseMinX = parseFloat(cs.paddingLeft) || 0;
    const baseMinY = parseFloat(cs.paddingTop) || 0;
    const baseMaxX = Math.max(baseMinX, bounds.clientWidth - (parseFloat(cs.paddingRight) || 0) - w);
    const baseMaxY = Math.max(baseMinY, bounds.clientHeight - (parseFloat(cs.paddingBottom) || 0) - h);

    const o = getFloatingObstacleInsets();
    const minX = o.left ? Math.max(baseMinX, o.left + obstacleGap) : baseMinX;
    const minY = o.top ? Math.max(baseMinY, o.top + obstacleGap) : baseMinY;
    const maxX = o.right ? Math.min(baseMaxX, bounds.clientWidth - o.right - obstacleGap - w) : baseMaxX;
    const maxY = o.bottom ? Math.min(baseMaxY, bounds.clientHeight - o.bottom - obstacleGap - h) : baseMaxY;

    // Sem espaço livre (tela pequena demais): fica no começo da faixa em vez de inverter os limites.
    return {
      minX,
      minY,
      maxX: Math.max(minX, maxX),
      maxY: Math.max(minY, maxY),
      baseMinY,
      baseMaxY,
    };
  }, [obstacleGap]);

  const toPoint = useCallback(
    (pos: FloatingPosition) => {
      const l = getLimits();
      if (!l) return null;
      const y = l.baseMinY + (l.baseMaxY - l.baseMinY) * pos.yRatio;
      return { x: pos.side === "left" ? l.minX : l.maxX, y: clamp(y, l.minY, l.maxY) };
    },
    [getLimits],
  );

  const apply = useCallback(
    (pos: FloatingPosition) => {
      const p = toPoint(pos);
      if (p && ref.current) ref.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
    },
    [toPoint],
  );

  const commit = useCallback(
    (pos: FloatingPosition) => {
      setPosition(pos);
      writeStored(storageKey, pos);
    },
    [storageKey],
  );

  // Reaplica ao mudar a posição e sempre que a viewport ou o próprio widget mudam de tamanho.
  useLayoutEffect(() => {
    apply(position);
    // Primeira colocação sem transição (senão anima vindo do canto 0,0).
    const el = ref.current;
    if (el && !el.dataset.ready) requestAnimationFrame(() => (el.dataset.ready = "true"));
  }, [apply, position]);
  useEffect(() => {
    const el = ref.current;
    const onResize = () => apply(positionRef.current);
    window.addEventListener("resize", onResize);
    // Header/sidebar/bottom nav montou, desmontou ou mudou de tamanho: reposiciona.
    const unsubscribe = subscribeFloatingObstacles(onResize);
    const ro = typeof ResizeObserver !== "undefined" && el ? new ResizeObserver(onResize) : null;
    if (el) ro?.observe(el);
    return () => {
      window.removeEventListener("resize", onResize);
      unsubscribe();
      ro?.disconnect();
    };
  }, [apply]);

  const onPointerDown = useCallback(
    (e: React.PointerEvent<T>) => {
      const el = ref.current;
      if (!el || (e.pointerType === "mouse" && e.button !== 0)) return;
      const start = toPoint(positionRef.current);
      const limits = getLimits();
      if (!start || !limits) return;

      const originX = e.clientX;
      const originY = e.clientY;
      const pointerId = e.pointerId;
      let dragging = false;
      let current = start;

      const move = (ev: PointerEvent) => {
        if (ev.pointerId !== pointerId) return;
        const dx = ev.clientX - originX;
        const dy = ev.clientY - originY;
        if (!dragging) {
          if (Math.hypot(dx, dy) < threshold) return;
          dragging = true;
          el.dataset.dragging = "true";
          el.setPointerCapture?.(pointerId);
        }
        current = {
          x: clamp(start.x + dx, limits.minX, limits.maxX),
          y: clamp(start.y + dy, limits.minY, limits.maxY),
        };
        el.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      };

      const end = (ev: PointerEvent) => {
        if (ev.pointerId !== pointerId) return;
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", end);
        window.removeEventListener("pointercancel", end);
        if (!dragging) return;
        delete el.dataset.dragging;
        suppressClickRef.current = ev.type === "pointerup";
        const center = current.x + el.offsetWidth / 2;
        const range = limits.baseMaxY - limits.baseMinY;
        const next: FloatingPosition = {
          side: center < window.innerWidth / 2 ? "left" : "right",
          yRatio: range > 0 ? clamp((current.y - limits.baseMinY) / range, 0, 1) : 1,
        };
        commit(next);
        // Mesma posição de antes não dispara o layout effect: anima a volta pra borda aqui.
        apply(next);
      };

      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", end);
      window.addEventListener("pointercancel", end);
    },
    [apply, commit, getLimits, threshold, toPoint],
  );

  const onClickCapture = useCallback((e: React.MouseEvent<T>) => {
    if (!suppressClickRef.current) return;
    suppressClickRef.current = false;
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<T>) => {
      const pos = positionRef.current;
      const l = getLimits();
      if (!l) return;
      const range = l.baseMaxY - l.baseMinY;
      const stepRatio = range > 0 ? keyboardStep / range : 0;
      let next: FloatingPosition | null = null;
      if (e.key === "ArrowLeft") next = { ...pos, side: "left" };
      else if (e.key === "ArrowRight") next = { ...pos, side: "right" };
      else if (e.key === "ArrowUp") next = { ...pos, yRatio: clamp(pos.yRatio - stepRatio, 0, 1) };
      else if (e.key === "ArrowDown") next = { ...pos, yRatio: clamp(pos.yRatio + stepRatio, 0, 1) };
      if (!next) return;
      e.preventDefault();
      commit(next);
    },
    [commit, getLimits, keyboardStep],
  );

  return {
    ref,
    boundsRef,
    side: position.side,
    handlers: { onPointerDown, onClickCapture, onKeyDown },
  };
}

export default useDraggableFloating;
