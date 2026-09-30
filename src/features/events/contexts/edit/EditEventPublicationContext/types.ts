import type { EventPublishReadiness } from "@/features/events/hooks/useEventPublishReadiness";

export interface EditEventPublicationContextValue {
  isPublished: boolean;
  isPublishing: boolean;
  isUnpublishing: boolean;
  // Ambos sempre pedem confirmação (ConfirmationFloatingPanel) antes de
  // rodar — publicar/despublicar são ações de gestão, mesmo tratamento que
  // arquivar/excluir/duplicar (ver EditEventLifecycleContext). Não expor
  // publish/unpublish "diretos" aqui de propósito, pra nenhum consumidor
  // novo acabar pulando a confirmação sem querer.
  requestPublish: () => void;
  requestUnpublish: () => void;
  // Mesma instância de useEventPublishReadiness (prontidão vinda do backend)
  // já calculada aqui pro gate do botão Publicar — reexposta pra quem
  // precisar mostrar o detalhe (ex.: popover de "setup do evento" no
  // header), em vez de cada consumidor disparar seu próprio fetch.
  publishReadiness: EventPublishReadiness;
}

export interface EditEventPublicationProviderProps {
  children: React.ReactNode;
}
