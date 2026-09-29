import type { EventPublishReadiness } from "@/features/events/helpers/computeEventPublishReadiness.helper";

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
  // Mesma instância de useEventPublishReadiness já calculada aqui pro gate
  // do botão Publicar — reexposta pra quem precisar mostrar o detalhe (ex.:
  // popover de "setup do evento" no header), em vez de cada consumidor
  // disparar seu próprio fetch de projects/forms/assignments do evento.
  publishReadiness: EventPublishReadiness & { isLoading: boolean };
}

export interface EditEventPublicationProviderProps {
  children: React.ReactNode;
}
