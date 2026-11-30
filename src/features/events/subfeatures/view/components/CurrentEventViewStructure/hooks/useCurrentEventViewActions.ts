import { useCallback, useMemo } from "react";
import { useCurrentEventView } from "@/features/events/subfeatures/view/contexts/CurrentEventViewContext/useCurrentEventView";
import { useEventJoinAction } from "@/features/events/hooks/useEventJoinAction";
import { useEventShare } from "@/features/events/hooks/useEventShare";
import { useEventSaveAction } from "@/features/events/hooks/useEventSaveAction";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import type { IconType } from "react-icons";
import { FaUserPlus } from "react-icons/fa6";
import { LuExternalLink, LuPencilLine, LuRadio, LuShare2 } from "react-icons/lu";
import { IoBookmark, IoBookmarkOutline } from "react-icons/io5";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { publicEventUrl } from "@/features/main/constants/publicEventPaths";

export type CurrentEventSecondaryAction = "save" | "share" | "edit" | "public";

export interface CurrentEventPrimaryAction {
  visible: boolean;
  label: string;
  icon?: IconType;
  onClick: () => void;
}

// Botão principal do header do evento: "Colaborar" (membro/organizador —
// vai pro editor) ou "Participar" (não-membro — entra direto ou solicita,
// dependendo de allowsDirectJoin/isOpenForRegistration). Ausente quando
// nenhuma das duas se aplica (evento fechado pra inscrição e usuário não é
// membro).
export function useCurrentEventViewActions() {
  const { eventView } = useCurrentEventView();
  const { navigateToEventEditRoot, navigateToEventLiveRoot } = useEventNavigation();
  const { requestJoin, confirmationProps } = useEventJoinAction();
  const { shareEvent } = useEventShare();
  const { isSaved, toggleSave } = useEventSaveAction({
    id: eventView?.id ?? "",
    isSaved: eventView?.isSaved,
  });

  const isMember = !!(eventView?.isUserMember || eventView?.isUserOrganizer);
  const canDirectJoin = !isMember && !!eventView?.allowsDirectJoin;
  const canRequestParticipation =
    !isMember && !canDirectJoin && !!eventView?.isOpenForRegistration;

  const handleCollaborate = useCallback(() => {
    if (!eventView) return;
    navigateToEventEditRoot(eventView.id);
  }, [eventView, navigateToEventEditRoot]);

  const handleJoin = useCallback(() => {
    if (!eventView) return;
    requestJoin({
      eventId: eventView.id,
      eventName: eventView.name,
      eventImageUrl: eventView.imageUrl,
      isDirect: canDirectJoin,
    });
  }, [eventView, requestJoin, canDirectJoin]);

  const primaryAction = useMemo<CurrentEventPrimaryAction>(() => {
    if (!eventView) return { visible: false, label: "", onClick: () => {} };

    if (isMember && eventView.status === "in_progress") {
      return {
        visible: true,
        label: "Acompanhar ao vivo",
        icon: LuRadio,
        onClick: () => navigateToEventLiveRoot(eventView.id),
      };
    }

    if (isMember) {
      return { visible: true, label: "Colaborar", icon: LuPencilLine, onClick: handleCollaborate };
    }

    if (canDirectJoin || canRequestParticipation) {
      return { visible: true, label: "Participar", icon: FaUserPlus, onClick: handleJoin };
    }

    return { visible: false, label: "", onClick: () => {} };
  }, [eventView, isMember, canDirectJoin, canRequestParticipation, handleCollaborate, handleJoin, navigateToEventLiveRoot]);

  // "Editar evento" só vai pro menu quando o botão principal virou "Acompanhar
  // ao vivo" — fora disso o próprio botão "Colaborar" já leva ao editor.
  const isLivePrimary = isMember && eventView?.status === "in_progress";

  const secondaryActions = useMemo<
    ActionDropdownOption<CurrentEventSecondaryAction>[]
  >(
    () => [
      ...(isLivePrimary
        ? [{ value: "edit" as const, label: "Editar evento", icon: LuPencilLine }]
        : []),
      ...(eventView?.hasPublicPage
        ? [{ value: "public" as const, label: "Ver página pública", icon: LuExternalLink }]
        : []),
      {
        value: "save",
        label: isSaved ? "Remover dos salvos" : "Salvar evento",
        icon: isSaved ? IoBookmark : IoBookmarkOutline,
      },
      { value: "share", label: "Compartilhar", icon: LuShare2 },
    ],
    [isLivePrimary, eventView?.hasPublicPage, isSaved],
  );

  const handleSecondaryAction = useCallback(
    (action: CurrentEventSecondaryAction) => {
      if (!eventView) return;

      switch (action) {
        case "edit":
          handleCollaborate();
          break;
        case "public":
          window.open(publicEventUrl(eventView.slug), "_blank", "noopener");
          break;
        case "share":
          void shareEvent({
            id: eventView.id,
            slug: eventView.slug,
            isPublished: eventView.isPublished,
            name: eventView.name,
            shortDescription: eventView.shortDescription,
          });
          break;
        case "save":
          toggleSave();
          break;
      }
    },
    [eventView, shareEvent, toggleSave, handleCollaborate],
  );

  return {
    primaryAction,
    secondaryActions,
    handleSecondaryAction,
    isSaved,
    confirmationProps,
  };
}

export default useCurrentEventViewActions;
