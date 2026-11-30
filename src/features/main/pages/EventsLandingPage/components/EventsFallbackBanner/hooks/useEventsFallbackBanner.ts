import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import type {
  FallbackBannerLayout,
  FallbackBannerVariant,
  FallbackSideColumn,
} from "../types";
import { useFallbackBannerVariant } from "./useFallbackBannerVariant";
import { useFallbackEventShortcuts } from "./useFallbackEventShortcuts";

export type EventsFallbackBannerState =
  | { isLoading: true }
  | {
      isLoading: false;
      variant: FallbackBannerVariant;
      layout: FallbackBannerLayout;
      side: FallbackSideColumn | null;
    };

const MY_EVENTS_PATH = CompleteDesktopPaths.WORKSPACE_MY_EVENTS;

/**
 * Regras do banner de fallback: variante, ordem das áreas e coluna lateral.
 * - creator: coluna "Seus rascunhos" (some com 0; skeleton/erro só na coluna).
 * - member: coluna "Seus eventos"; sem eventos cai no layout do visitante. A lista decide o layout,
 *   então o banner espera por ela (skeleton inteiro) em vez de piscar o layout errado.
 * - visitor: ilustração à esquerda, texto à direita.
 */
export function useEventsFallbackBanner(): EventsFallbackBannerState {
  const variant = useFallbackBannerVariant();
  const shortcuts = useFallbackEventShortcuts(variant);

  if (!variant) return { isLoading: true };
  if (variant === "member" && shortcuts.status === "loading") return { isLoading: true };

  const hasSide =
    (variant === "creator" || variant === "member") &&
    (shortcuts.status !== "ready" || shortcuts.items.length > 0);

  const isCreator = variant === "creator";
  const side: FallbackSideColumn | null = hasSide
    ? {
        title: isCreator ? "Seus rascunhos" : "Seus eventos",
        viewAllTo: isCreator ? `${MY_EVENTS_PATH}?status=draft` : MY_EVENTS_PATH,
        errorMessage: isCreator
          ? "Não foi possível carregar seus rascunhos."
          : "Não foi possível carregar seus eventos.",
        state: shortcuts,
      }
    : null;

  const layout: FallbackBannerLayout = side
    ? "with-side"
    : isCreator
      ? "content-first"
      : "illustration-first";

  return { isLoading: false, variant, layout, side };
}
