import type { EmptyStateSize } from "@/shared/components/feedback/empty-state/EmptyStateFallback/types";

export interface PublicRequestErrorStateProps {
  /** Erro da query — decide a mensagem (429 × falha genérica). 404 não passa por aqui: cada tela trata o seu. */
  error?: unknown;
  /** O que falhou, já com artigo: "os eventos", "o projeto". */
  subject: string;
  onRetry: () => void;
  isRetrying?: boolean;
  size?: EmptyStateSize;
  className?: string;
}
