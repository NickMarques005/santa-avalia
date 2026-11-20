import type { CSSProperties } from "react";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import type { FormThemeColor } from "@/features/form/types/form-theme.types";

export const formThemeHex = (color?: FormThemeColor | null): string => getThemeColor(color ?? "blue");

/** Fundo suave + ícone na cor do tema do form (iconWrap). */
export const formThemeIconStyle = (color?: FormThemeColor | null): CSSProperties => {
  const hex = formThemeHex(color);
  return { color: hex, background: `color-mix(in srgb, ${hex} 14%, #fff)` };
};
