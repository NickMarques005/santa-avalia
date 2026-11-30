import type { IconType } from "react-icons";
import type { EventStatusTone } from "@/features/events/helpers/eventStatusDisplay";

/**
 * Quem vê o banner sem evento em andamento/a caminho:
 * - creator: logado com CREATE_EVENT — "Prepare seu próximo evento" + rascunhos;
 * - member: logado sem CREATE_EVENT — texto de descoberta + eventos de que participa;
 * - visitor: sem sessão — só descoberta.
 */
export type FallbackBannerVariant = "creator" | "member" | "visitor";

/** Ordem visual das áreas no desktop (o DOM é sempre conteúdo → ilustração → lateral). */
export type FallbackBannerLayout = "with-side" | "content-first" | "illustration-first";

/** Item da coluna lateral (rascunho ou evento do participante), já pronto para exibir. */
export interface FallbackEventShortcut {
  id: string;
  title: string;
  imageUrl?: string | null;
  badge: { label: string; tone: EventStatusTone; icon: IconType };
  /** Linha de apoio: "Editado há 2 dias" (rascunho) ou o período (evento). */
  meta: string;
  to: string;
  actionLabel: string;
}

export type FallbackShortcutsStatus = "idle" | "loading" | "error" | "ready";

export interface FallbackShortcutsState {
  status: FallbackShortcutsStatus;
  items: FallbackEventShortcut[];
  retry: () => void;
  isRetrying: boolean;
}

/** Coluna lateral pronta para o carrossel. */
export interface FallbackSideColumn {
  title: string;
  viewAllTo: string;
  errorMessage: string;
  state: FallbackShortcutsState;
}

export type FallbackIconSlot = "left" | "top" | "right";

export interface FallbackIllustrationIcon {
  icon: IconType;
  slot: FallbackIconSlot;
}
