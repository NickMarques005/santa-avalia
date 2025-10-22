import { useState, useEffect, useMemo } from 'react';

interface UseOverlayWidthOptions {
  defaultWidth: string | number;
  fallbackScreenWidth?: string;
  minScreenMargin?: number;
  responsive?: boolean;
}

interface UseOverlayWidthReturn {
  width: string;
  widthPx: number;
  isFallback: boolean;
  screenWidth: number;
}

/**
 * Hook para calcular o width ideal de overlays (sidebars, modals, popovers)
 * garantindo que sempre caibam na tela de forma responsiva.
 */
export function useOverlayWidth(options: UseOverlayWidthOptions): UseOverlayWidthReturn {
  const {
    defaultWidth,
    fallbackScreenWidth = "90%",
    minScreenMargin = 16,
    responsive = true,
  } = options;

  const [screenWidth, setScreenWidth] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth;
    }
    return 1024; // fallback SSR
  });

  // Converte o defaultWidth para pixels
  const defaultWidthPx = useMemo(() => {
    return parseWidthToPixels(defaultWidth);
  }, [defaultWidth]);

  // Extrai a porcentagem do fallback
  const fallbackPercentage = useMemo(() => {
    const match = fallbackScreenWidth.match(/^(\d+(?:\.\d+)?)%$/);
    return match ? parseFloat(match[1]) / 100 : 0.9;
  }, [fallbackScreenWidth]);

  // Calcula o width máximo disponível considerando as margens
  const maxAvailableWidth = screenWidth - (minScreenMargin * 2);

  // Determina se deve usar o fallback
  const shouldUseFallback = defaultWidthPx > maxAvailableWidth;

  // Calcula o width final
  const { width, widthPx, isFallback } = useMemo(() => {
    if (shouldUseFallback) {
      const fallbackWidthPx = Math.floor(screenWidth * fallbackPercentage);
      return {
        width: fallbackScreenWidth,
        widthPx: fallbackWidthPx,
        isFallback: true,
      };
    }

    return {
      width: typeof defaultWidth === 'number' ? `${defaultWidth}px` : defaultWidth,
      widthPx: defaultWidthPx,
      isFallback: false,
    };
  }, [shouldUseFallback, screenWidth, fallbackPercentage, fallbackScreenWidth, defaultWidth, defaultWidthPx]);

  // Listener de resize
  useEffect(() => {
    if (!responsive || typeof window === 'undefined') return;

    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [responsive]);

  return {
    width,
    widthPx,
    isFallback,
    screenWidth,
  };
}

/**
 * Converte diferentes formatos de width para pixels
 */
function parseWidthToPixels(width: string | number): number {
  if (typeof width === 'number') {
    return width;
  }

  // Remove espaços
  const trimmed = width.trim();

  // Pixels
  if (trimmed.endsWith('px')) {
    return parseFloat(trimmed);
  }

  // REM (assumindo 16px = 1rem)
  if (trimmed.endsWith('rem')) {
    return parseFloat(trimmed) * 16;
  }

  // EM (assumindo 16px = 1em)
  if (trimmed.endsWith('em')) {
    return parseFloat(trimmed) * 16;
  }

  // VW (viewport width)
  if (trimmed.endsWith('vw')) {
    if (typeof window !== 'undefined') {
      return (parseFloat(trimmed) / 100) * window.innerWidth;
    }
    return parseFloat(trimmed) * 10; // fallback
  }

  const num = parseFloat(trimmed);
  return isNaN(num) ? 0 : num;
}