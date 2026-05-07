
import type {
  DefaultComponentSizeDefinitions,
  SizeValue,
  NormalizedSize,
} from "@/shared/types/ui/size.types";

export const HEADER_COMPONENT_SIZES: Record<DefaultComponentSizeDefinitions, number> = {
  xxs: 24,
  xs: 36,
  sm: 40,
  md: 44,
  lg: 56,
  xl: 64,
  xxl: 72,
};

/** Retorna font-size da raiz (document.documentElement) em px. SSR-safe (fallback 16). */
export const getRootFontSize = (fallback = 16): number => {
  if (typeof window === "undefined" || typeof getComputedStyle !== "function") return fallback;
  try {
    const fs = getComputedStyle(document.documentElement).fontSize;
    const parsed = parseFloat(String(fs).replace(/[^0-9.]/g, ""));
    return Number.isNaN(parsed) || parsed <= 0 ? fallback : parsed;
  } catch {
    return fallback;
  }
};

/** Converte rem -> px usando root font-size. */
export const pxFromRem = (rem: number, rootFallback = 16): number => rem * getRootFontSize(rootFallback);

/** Converte em -> px (aproximação com root font-size). */
export const pxFromEm = (em: number, rootFallback = 16): number => em * getRootFontSize(rootFallback);

/** Parse simples de string de tamanho -> { value, unit } ou undefined. */
export const parseCssSize = (input?: string) => {
  if (!input || typeof input !== "string") return undefined;
  const s = input.trim().toLowerCase();
  // captura número e unidade opcional
  const m = s.match(/^(-?\d+(\.\d+)?)([a-z%]+)?$/i);
  if (!m) return undefined;
  const value = parseFloat(m[1]);
  const unit = (m[3] as string | undefined) || undefined;
  return { value, unit };
};


/**
 * Converte vw -> px usando window.innerWidth (SSR-safe: fallback para value*16).
 * retorna number.
 */
export const pxFromVw = (vw: number, fallback = 16) => {
  if (typeof window === "undefined") return (vw / 100) * fallback * 16;
  return (vw / 100) * window.innerWidth;
};

/**
 * Converte vh -> px usando window.innerHeight (SSR-safe: fallback para value*16).
 */
export const pxFromVh = (vh: number, fallback = 16) => {
  if (typeof window === "undefined") return (vh / 100) * fallback * 16;
  return (vh / 100) * window.innerHeight;
};

/* --- Tokens / validação --- */

/** Verifica se string é token válido (xs, sm, md, lg). */
export const isValidSizeToken = (value?: string): value is DefaultComponentSizeDefinitions =>
  !!value && ["xs", "sm", "md", "lg"].includes(value);

/* --- Conversão principal --- */

/**
 * Converte um SizeValue para pixels quando possível.
 * - number -> retorna number
 * - token (xs/sm/md/lg) -> mapeia usando HEADER_COMPONENT_SIZES
 * - "NNpx" -> parseFloat
 * - "NNrem" -> pxFromRem
 * - "NNem"  -> pxFromEm (aprox)
 * - "NNvw" -> pxFromVw (usa window quando disponível)
 * - "NNvh" -> pxFromVh
 * - outras unidades (%) -> tenta parseFloat e retorna número (sem garantia absoluta)
 *
 * SSR-safe: quando precisa de viewport/root, tem fallback razoável.
 */
export const convertToPx = (size: SizeValue, fallbackPx = HEADER_COMPONENT_SIZES.md): number => {
  // number
  if (typeof size === "number" && Number.isFinite(size)) return size;

  // string
  if (typeof size === "string") {
    const s = size.trim();

    // token
    if (isValidSizeToken(s)) {
      return HEADER_COMPONENT_SIZES[s];
    }

    // parse
    const parsed = parseCssSize(s);
    if (!parsed) {
      // se não conseguiu parsear, tenta número bruto
      const maybe = parseFloat(s);
      if (!Number.isNaN(maybe)) return maybe;
      return fallbackPx;
    }

    const { value, unit } = parsed;

    switch (unit) {
      case undefined:
      case "px":
        return value;
      case "rem":
        return pxFromRem(value);
      case "em":
        return pxFromEm(value);
      case "vw":
        return pxFromVw(value, fallbackPx);
      case "vh":
        return pxFromVh(value, fallbackPx);
      case "%":
        // porcentagem é contextual; não podemos garantir. usar fallback relativo ao fallbackPx.
        // Ex: "50%" => retornamos fallbackPx * 0.5 (aprox)
        return Math.round((value / 100) * fallbackPx);
      default:
        // unidades exóticas (cm, in, pt, etc) -> tentar parseFloat (possível erro)
        return value;
    }
  }

  // token já tratado; fallback
  return fallbackPx;
};

/* --- Normalização completa --- */

/**
 * Normaliza um tamanho em uma estrutura utilitária:
 * - px: número
 * - css: string pronta
 * - rem: string pronta
 */
export const normalizeSize = (size: SizeValue | undefined, defaultPx = HEADER_COMPONENT_SIZES.md): NormalizedSize => {
  const px = convertToPx(size ?? defaultPx, defaultPx);
  const css = `${px}px`;
  const rem = `${px / getRootFontSize()}rem`;
  return { px, css, rem };
};

/** Calcula tamanho proporcional: ratio * baseSize */
export const calculateProportionalSize = (baseSize: SizeValue, ratio: number): number => {
  const basePx = convertToPx(baseSize);
  return Math.round(basePx * ratio);
};

/** Retorna próximo token (up/down) */
export const getNextSize = (currentSize: DefaultComponentSizeDefinitions, direction: "up" | "down"): DefaultComponentSizeDefinitions => {
  const sizes: DefaultComponentSizeDefinitions[] = ["xs", "sm", "md", "lg"];
  const idx = sizes.indexOf(currentSize);
  if (idx === -1) return "md";
  if (direction === "up") return sizes[Math.min(idx + 1, sizes.length - 1)];
  return sizes[Math.max(idx - 1, 0)];
};

/** Compara dois tamanhos (retorna px1 - px2) */
export const compareSizes = (size1: SizeValue, size2: SizeValue): number => convertToPx(size1) - convertToPx(size2);

/** Máximo entre dois tamanhos (em px) */
export const maxSize = (size1: SizeValue, size2: SizeValue): number => Math.max(convertToPx(size1), convertToPx(size2));

/** Mínimo entre dois tamanhos (em px) */
export const minSize = (size1: SizeValue, size2: SizeValue): number => Math.min(convertToPx(size1), convertToPx(size2));

export default {
  HEADER_COMPONENT_SIZES,
  getRootFontSize,
  parseCssSize,
  pxFromRem,
  pxFromEm,
  pxFromVw,
  pxFromVh,
  isValidSizeToken,
  convertToPx,
  normalizeSize,
  calculateProportionalSize,
  getNextSize,
  compareSizes,
  maxSize,
  minSize,
};
