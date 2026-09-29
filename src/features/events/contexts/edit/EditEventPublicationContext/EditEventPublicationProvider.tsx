import React, { useCallback, useMemo } from "react";
import { LuGlobe, LuGlobeLock } from "react-icons/lu";
import { useCurrentEditEvent } from "../CurrentEditEventContext";
import { usePublishEventService } from "@/features/events/hooks/usePublishEventService";
import { useEventPublishReadiness } from "@/features/events/hooks/useEventPublishReadiness";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { EditEventPublicationContext } from "./EditEventPublicationContext";
import { EditEventPublicationProviderProps } from "./types";

// Centraliza a lógica de publish/unpublish (RDN futura, sem endpoint ainda —
// ver usePublishEventService) num único lugar: antes disso, CurrentEventEditHeaderContent,
// MobileCurrentEventEditHeader e EditEventManagementPage cada um chamava
// usePublishEventService + montava seu próprio toast/confirm, triplicando a
// mesma lógica. Agora os três só consomem useEditEventPublication().
// Publicar/despublicar sempre pedem confirmação — são ações de gestão como
// arquivar/excluir/duplicar (ver EditEventLifecycleContext, mesmo padrão).
export const EditEventPublicationProvider: React.FC<
  EditEventPublicationProviderProps
> = ({ children }) => {
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event;

  const { publishEvent, unpublishEvent, isPublishing, isUnpublishing } =
    usePublishEventService({ id: event?.id ?? "" });
  const publishReadiness = useEventPublishReadiness({
    eventId: event?.id ?? null,
    sessionMode: event?.settings?.evaluation?.sessionMode ?? "free",
    enabled: !event?.isPublished,
  });

  const { success, error: toastError } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const publish = useCallback(async () => {
    try {
      await publishEvent();
      success(`${event?.name} já está visível aos participantes`, "Evento publicado com sucesso");
    } catch (err) {
      toastError(err instanceof Error ? err.message : "Erro ao publicar o evento.");
    }
  }, [publishEvent, success, toastError]);

  const unpublish = useCallback(async () => {
    try {
      await unpublishEvent();
      success(`${event?.name} voltou a ficar editável`, "Evento despublicado com sucesso");
    } catch (err) {
      toastError(err instanceof Error ? err.message : "Erro ao despublicar o evento.");
    }
  }, [unpublishEvent, success, toastError]);

  const requestUnpublish = useCallback(() => {
    void confirmAndRun(unpublish, {
      title: "Despublicar evento?",
      description:
        "O evento deixa de ficar visível publicamente até ser publicado novamente. Ninguém perde acesso ao que já preencheu.",
      confirmText: "Despublicar",
      cancelText: "Cancelar",
      icon: LuGlobeLock,
      keepOpenWhileRunning: true,
    });
  }, [confirmAndRun, unpublish]);

  const requestPublish = useCallback(() => {
    if (!publishReadiness.isLoading && !publishReadiness.canPublish) {
      const [firstReason, ...rest] = publishReadiness.reasons;
      toastError(
        rest.length > 0
          ? `${firstReason} (+${rest.length} outro${rest.length > 1 ? "s" : ""} problema${rest.length > 1 ? "s" : ""})`
          : firstReason,
      );
      return;
    }

    void confirmAndRun(publish, {
      title: "Publicar evento?",
      description:
        "O evento fica visível publicamente para quem tem o link ou encontra pela busca. Você pode despublicar a qualquer momento.",
      confirmText: "Publicar",
      cancelText: "Cancelar",
      icon: LuGlobe,
      keepOpenWhileRunning: true,
    });
  }, [confirmAndRun, publish, publishReadiness, toastError]);

  const value = useMemo(
    () => ({
      isPublished: Boolean(event?.isPublished),
      isPublishing,
      isUnpublishing,
      requestPublish,
      requestUnpublish,
      publishReadiness,
    }),
    [
      event?.isPublished,
      isPublishing,
      isUnpublishing,
      requestPublish,
      requestUnpublish,
      publishReadiness,
    ],
  );

  return (
    <EditEventPublicationContext.Provider value={value}>
      {children}
      <ConfirmationFloatingPanel {...confirmationProps} />
    </EditEventPublicationContext.Provider>
  );
};

EditEventPublicationProvider.displayName = "EditEventPublicationProvider";
