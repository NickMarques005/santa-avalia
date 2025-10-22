import { useCallback, useEffect, useMemo, useState } from "react";

export type Mode = "docked" | "floating";

const DEFAULTS = {
  WIDTH: 420,
  MIN_WIDTH: 320,
  MAX_WIDTH: 600,
  HEIGHT: 600,
  MIN_HEIGHT: 200,
  MAX_HEIGHT: 1200,
  STORAGE_KEY: "chat-side-panel-state",
  DOCK_MARGIN: 12,
};

const readStored = (key: string) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

const writeStored = (key: string, v: any) => {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {
    console.warn("Erro ao salvar no localStorage");
  }
};

export function useChatPanelState(opts?: {
  initialWidth?: number;
  minWidth?: number;
  maxWidth?: number;
  initialHeight?: number;
  minHeight?: number;
  maxHeight?: number;
  storageKey?: string;
  forceFloatingOnSmall?: boolean;
  isSmallScreen?: boolean;
}) {
  const {
    initialWidth = DEFAULTS.WIDTH,
    minWidth = DEFAULTS.MIN_WIDTH,
    maxWidth = DEFAULTS.MAX_WIDTH,
    initialHeight = DEFAULTS.HEIGHT,
    minHeight = DEFAULTS.MIN_HEIGHT,
    maxHeight = DEFAULTS.MAX_HEIGHT,
    storageKey = DEFAULTS.STORAGE_KEY,
    forceFloatingOnSmall = true,
    isSmallScreen = false,
  } = opts ?? {};

  const stored = typeof window !== "undefined" ? (readStored(storageKey) || {}) : {};

  const [mode, setMode] = useState<Mode>((stored.mode as Mode) || "docked");
  const [width, setWidth] = useState<number>(stored.width ?? initialWidth);
  const [height, setHeight] = useState<number>(stored.height ?? initialHeight);

  const initialX = ((): number => {
    if (typeof window === "undefined") return 0;
    const w = stored.width ?? initialWidth;
    return Math.max(0, window.innerWidth - w - DEFAULTS.DOCK_MARGIN);
  })();
  const [x, setX] = useState<number>(stored.x ?? initialX);
  const [y, setY] = useState<number>(stored.y ?? DEFAULTS.DOCK_MARGIN);

  // force floating on small screens if requested
  useEffect(() => {
    if (forceFloatingOnSmall && isSmallScreen && mode === "docked") {
      setMode("floating");
    }
  }, [forceFloatingOnSmall, isSmallScreen, mode]);

  // persist
  useEffect(() => {
    if (typeof window === "undefined") return;
    writeStored(storageKey, { mode, width, height, x, y });
  }, [mode, width, height, x, y, storageKey]);

  const updateDockedPosition = useCallback(
    (w = width) => {
      if (typeof window === "undefined") return;
      const newX = Math.max(0, window.innerWidth - w - DEFAULTS.DOCK_MARGIN);
      setX(newX);
      const maxY = Math.max(0, window.innerHeight - DEFAULTS.MIN_HEIGHT - DEFAULTS.DOCK_MARGIN);
      setY((prev) => Math.min(prev, maxY));
    },
    [width]
  );

  // recalc when width changes and we're docked
  useEffect(() => {
    if (mode === "docked") updateDockedPosition(width);
  }, [mode, width, updateDockedPosition]);

  const enableResizing = useMemo(() => {
    if (mode === "docked") {
      return { left: true, right: false, top: false, bottom: false, topLeft: false, topRight: false, bottomLeft: false, bottomRight: false };
    }
    return { left: true, right: true, top: true, bottom: true, topLeft: true, topRight: true, bottomLeft: true, bottomRight: true };
  }, [mode]);

  const enableDragging = mode === "floating";

  const onResizeStop = useCallback(
    (ref: HTMLElement, position: { x: number; y: number } | null) => {
      const w = Math.max(minWidth, Math.min(maxWidth, ref.offsetWidth));
      const h = Math.max(minHeight, Math.min(maxHeight, ref.offsetHeight));
      setWidth(w);
      setHeight(h);
      if (position) {
        setX(Math.round(position.x));
        setY(Math.round(position.y));
      }
    },
    [minWidth, maxWidth, minHeight, maxHeight]
  );

  const onDragStop = useCallback((position: { x: number; y: number }) => {
    setX(Math.round(position.x));
    setY(Math.round(position.y));
  }, []);

  const toggleMode = useCallback(() => {
    setMode((m) => (m === "docked" ? "floating" : "docked"));
  }, []);

  const resetWidth = useCallback(() => {
    setWidth(DEFAULTS.WIDTH);
    updateDockedPosition(DEFAULTS.WIDTH);
  }, [updateDockedPosition]);

  return {
    // state
    mode,
    width,
    height,
    x,
    y,

    // capabilities
    enableResizing,
    enableDragging,

    // actions
    setWidth,
    setHeight,
    setX,
    setY,
    setMode,
    updateDockedPosition,
    onResizeStop,
    onDragStop,
    toggleMode,
    resetWidth,
    // dims constraints (for passing to Rnd props)
    minWidth,
    maxWidth,
    minHeight,
    maxHeight,
  } as const;
}