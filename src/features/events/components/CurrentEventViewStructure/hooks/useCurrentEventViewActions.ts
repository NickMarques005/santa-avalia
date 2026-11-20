import { useCallback, useMemo } from "react";
import { useCurrentEventView } from "@/features/events/contexts/view/CurrentEventViewContext/useCurrentEventView";
import { useEventJoinAction } from "@/features/events/hooks/useEventJoinAction";
import { useEventShare } from "@/features/events/hooks/useEventShare";
import { useEventSaveAction } from "@/features/events/hooks/useEventSaveAction";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import type { IconType } from "react-icons";
import { FaUserPlus } from "react-icons/fa6";
import { LuPencilLine } from "react-icons/lu";

export type CurrentEventSecondaryAction = "save" | "share";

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
  const { navigateToEventEditRoot } = useEventNavigation();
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

    if (isMember) {
      return { visible: true, label: "Colaborar", icon: LuPencilLine, onClick: handleCollaborate };
    }

    if (canDirectJoin || canRequestParticipation) {
      return { visible: true, label: "Participar", icon: FaUserPlus, onClick: handleJoin };
    }

    return { visible: false, label: "", onClick: () => {} };
  }, [eventView, isMember, canDirectJoin, canRequestParticipation, handleCollaborate, handleJoin]);

  const handleSecondaryAction = useCallback(
    (action: CurrentEventSecondaryAction) => {
      if (!eventView) return;

      switch (action) {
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
    [eventView, shareEvent, toggleSave],
  );

  return { primaryAction, handleSecondaryAction, isSaved, confirmationProps };
}

export default useCurrentEventViewActions;
