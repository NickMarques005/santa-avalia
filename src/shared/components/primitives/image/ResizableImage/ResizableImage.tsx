import React, { useRef, useState, useEffect, useCallback } from "react";
import clsx from "clsx";
import styles from "./ResizableImage.module.scss";
import { ResizableImageProps, ResizeHandleAxis } from "./types";

const ResizableImage: React.FC<ResizableImageProps> = ({
  src,
  alt = "Resizable image",
  initialWidth,
  maxWidth = 1200,
  minWidth = 200,
  minHeight = 100,
  aspectRatio,
  lockAspectRatio = true,
  resizeHandles = ["e", "w"],
  containerSelector = "[data-resizable-container]",
  onResize,
  onResizeStart,
  onResizeStop,
  className,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [isResizing, setIsResizing] = useState(false);
  const [activeHandle, setActiveHandle] = useState<ResizeHandleAxis | null>(
    null,
  );

  // Estado para dimensões
  const [storedWidth, setStoredWidth] = useState<number | null>(
    initialWidth || null,
  );
  const [naturalAspectRatio, setNaturalAspectRatio] = useState<number | null>(
    aspectRatio || null,
  );
  const [containerMaxWidth, setContainerMaxWidth] = useState<number>(maxWidth);

  // Refs para tracking durante resize
  const resizeStartData = useRef<{
    startX: number;
    startY: number;
    startWidth: number;
    startHeight: number;
    handle: ResizeHandleAxis;
  } | null>(null);

  // Busca o container pai responsável pelo limite de largura
  const findParentContainer = useCallback((): HTMLElement | null => {
    if (!wrapperRef.current) return null;

    let element: HTMLElement | null = wrapperRef.current;

    // Percorre DOM até encontrar elemento com data-attribute ou maxDepth
    const maxDepth = 10;
    let depth = 0;

    while (element && depth < maxDepth) {
      element = element.parentElement;

      if (!element) break;

      // Verifica se elemento match o selector (data-attribute, classe, etc)
      if (element.matches(containerSelector)) {
        return element;
      }

      depth++;
    }

    return null;
  }, [containerSelector]);

  // Atualiza containerMaxWidth baseado no container pai identificado
  // Usa ResizeObserver para reagir a mudanças de layout
  useEffect(() => {
    const updateContainerWidth = () => {
      const container = findParentContainer();

      if (container) {
        const rect = container.getBoundingClientRect();
        const availableWidth = rect.width;
        const effectiveMaxWidth = Math.min(availableWidth, maxWidth);
        setContainerMaxWidth(effectiveMaxWidth);
      } else {
        // Fallback: usa maxWidth fornecido via prop
        setContainerMaxWidth(maxWidth);
      }
    };

    updateContainerWidth();

    // Observer para reagir a mudanças no container
    const container = findParentContainer();
    const resizeObserver = new ResizeObserver(updateContainerWidth);

    if (container) {
      resizeObserver.observe(container);
    }

    // Observer para mudanças globais de viewport
    window.addEventListener("resize", updateContainerWidth);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateContainerWidth);
    };
  }, [maxWidth, findParentContainer]);

  // Carrega aspect ratio natural da imagem
  // Calcula width inicial se não fornecido
  useEffect(() => {
    if (aspectRatio) {
      setNaturalAspectRatio(aspectRatio);
      return;
    }

    const img = new Image();
    img.onload = () => {
      const ratio = img.naturalWidth / img.naturalHeight;
      setNaturalAspectRatio(ratio);

      // Define width inicial padrão se não fornecido
      if (!storedWidth) {
        const defaultWidth = Math.min(500, containerMaxWidth * 0.8);
        setStoredWidth(defaultWidth);
      }
    };
    img.src = src;
  }, [src, aspectRatio, storedWidth, containerMaxWidth]);

  /**
   * Calcula dimensões para display considerando:
   * - storedWidth (valor real salvo)
   * - containerMaxWidth (limite do container pai)
   * - minWidth/minHeight (limites mínimos)
   */
  const getDisplayDimensions = useCallback(() => {
    if (!naturalAspectRatio) {
      return { width: minWidth, height: minHeight };
    }

    let displayWidth = storedWidth || Math.min(500, containerMaxWidth * 0.8);

    // Garante que não ultrapassa limites do container
    displayWidth = Math.min(displayWidth, containerMaxWidth);

    // Aplica limites mín/máx
    displayWidth = Math.max(
      minWidth,
      Math.min(displayWidth, containerMaxWidth),
    );

    const displayHeight = displayWidth / naturalAspectRatio;

    return {
      width: displayWidth,
      height: Math.max(minHeight, displayHeight),
    };
  }, [storedWidth, naturalAspectRatio, containerMaxWidth, minWidth, minHeight]);

  const { width: displayWidth, height: displayHeight } = getDisplayDimensions();

  // Inicia operação de resize
  // Salva estado inicial e configura cursores
  const handleResizeStart = useCallback(
    (e: React.MouseEvent, handle: ResizeHandleAxis) => {
      e.preventDefault();
      e.stopPropagation();

      if (!naturalAspectRatio) return;

      setIsResizing(true);
      setActiveHandle(handle);
      onResizeStart?.();

      resizeStartData.current = {
        startX: e.clientX,
        startY: e.clientY,
        startWidth: displayWidth,
        startHeight: displayHeight,
        handle,
      };

      document.body.style.cursor = getCursorForHandle(handle);
      document.body.style.userSelect = "none";
    },
    [displayWidth, displayHeight, naturalAspectRatio, onResizeStart],
  );

  // Processa movimento durante resize
  // Calcula novas dimensões respeitando aspect ratio e limites de tamanho
  const handleResizeMove = useCallback(
    (e: MouseEvent) => {
      if (!isResizing || !resizeStartData.current || !naturalAspectRatio)
        return;

      const { startX, startWidth, handle } = resizeStartData.current;
      const deltaX = e.clientX - startX;

      let newWidth = startWidth;

      // Calcula nova largura baseado na direção do handle
      switch (handle) {
        case "e":
        case "se":
        case "ne":
          newWidth = startWidth + deltaX;
          break;
        case "w":
        case "sw":
        case "nw":
          newWidth = startWidth - deltaX;
          break;
      }

      // Aplica limites (mín/máx e container)
      newWidth = Math.max(minWidth, Math.min(newWidth, containerMaxWidth));

      // Calcula altura mantendo aspect ratio se lockAspectRatio ativo
      const newHeight = lockAspectRatio
        ? newWidth / naturalAspectRatio
        : Math.max(minHeight, newWidth / naturalAspectRatio);

      // Atualiza stored width (valor real a ser persistido)
      setStoredWidth(newWidth);

      // Callback opcional durante resize (útil para preview em tempo real)
      onResize?.(newWidth, newHeight);
    },
    [
      isResizing,
      naturalAspectRatio,
      minWidth,
      minHeight,
      containerMaxWidth,
      lockAspectRatio,
      onResize,
    ],
  );

  // Finaliza operação de resize
  // Restaura cursores e dispara callback final
  const handleResizeEnd = useCallback(() => {
    if (!isResizing || !resizeStartData.current) return;

    setIsResizing(false);
    setActiveHandle(null);

    document.body.style.cursor = "";
    document.body.style.userSelect = "";

    // Callback final com dimensões definitivas (importante para salvar no store)
    if (naturalAspectRatio && storedWidth) {
      const finalHeight = storedWidth / naturalAspectRatio;
      onResizeStop?.(storedWidth, finalHeight);
    }

    resizeStartData.current = null;
  }, [isResizing, naturalAspectRatio, storedWidth, onResizeStop]);

  // Registra/remove event listeners globais durante resize
  useEffect(() => {
    if (isResizing) {
      document.addEventListener("mousemove", handleResizeMove);
      document.addEventListener("mouseup", handleResizeEnd);

      return () => {
        document.removeEventListener("mousemove", handleResizeMove);
        document.removeEventListener("mouseup", handleResizeEnd);
      };
    }
  }, [isResizing, handleResizeMove, handleResizeEnd]);

  // Renderiza handle individual de resize
  // Handles podem ser horizontais, verticais ou cant
  const renderHandle = (handle: ResizeHandleAxis) => {
    const isCorner = ["nw", "ne", "sw", "se"].includes(handle);
    const isHorizontal = ["e", "w"].includes(handle);
    const isActive = activeHandle === handle;

    return (
      <div
        key={handle}
        className={clsx(
          styles.resizeHandle,
          styles[`handle-${handle}`],
          isCorner && styles.corner,
          isHorizontal && styles.horizontal,
          !isHorizontal && !isCorner && styles.vertical,
          isActive && styles.active,
        )}
        onMouseDown={(e) => handleResizeStart(e, handle)}
      >
        {isCorner ? (
          <div className={styles.cornerDot} />
        ) : (
          <div className={styles.handleBar} />
        )}
      </div>
    );
  };

  // Indicador flutuante mostrando dimensões durante resize
  // Aparece apenas quando isResizing === true
  const renderSizeIndicator = () => {
    if (!isResizing || !storedWidth || !naturalAspectRatio) return null;

    const height = Math.round(storedWidth / naturalAspectRatio);

    return (
      <div className={styles.sizeIndicator}>
        {Math.round(storedWidth)} × {height}px
      </div>
    );
  };

  return (
    <div
      ref={wrapperRef}
      className={clsx(
        styles.resizableWrapper,
        isResizing && styles.isResizing,
        className,
      )}
      style={{
        maxWidth: `${displayWidth}px`,
        width: "100%",
      }}
    >
      <div className={styles.resizableContainer}>
        <img
          ref={imageRef}
          src={src}
          alt={alt}
          className={styles.image}
          style={{
            width: "100%",
            height: "auto",
            aspectRatio: naturalAspectRatio
              ? `${naturalAspectRatio}`
              : undefined,
          }}
          draggable={false}
        />

        {resizeHandles.map((handle) => renderHandle(handle))}
        {renderSizeIndicator()}
      </div>
    </div>
  );
};

// Helper: retorna cursor CSS apropriado baseado no handle
function getCursorForHandle(handle: ResizeHandleAxis): string {
  const cursors: Record<ResizeHandleAxis, string> = {
    n: "ns-resize",
    s: "ns-resize",
    e: "ew-resize",
    w: "ew-resize",
    ne: "nesw-resize",
    nw: "nwse-resize",
    se: "nwse-resize",
    sw: "nesw-resize",
  };
  return cursors[handle] || "default";
}

export default ResizableImage;
