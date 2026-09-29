import { TbClipboardCheck, TbClockPlus, TbSettings } from "react-icons/tb";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import { useLiveHeaderActions } from "./useLiveHeaderActions";

export type LiveHeaderMenuAction = "extend_deadline" | "settings" | "my_evaluations";

// Ações por permissão do header ao vivo (estender prazo, configurações,
// minhas avaliações) montadas pro ActionDropdown — compartilhadas entre o
// header desktop e o mobile. Voltar e notificações ficam fora do menu.
export function useLiveHeaderMenu(event: EventLiveData | null) {
  const { openSettings, openMyEvaluations, requestExtendDeadline, permissions } =
    useLiveHeaderActions(event);

  const actions: ActionDropdownOption<LiveHeaderMenuAction>[] = [];
  if (permissions?.canManageSettings) {
    actions.push(
      { label: "Estender prazo", value: "extend_deadline", icon: TbClockPlus },
      { label: "Configurações", value: "settings", icon: TbSettings },
    );
  } else if (permissions?.canGrade) {
    actions.push({ label: "Minhas avaliações", value: "my_evaluations", icon: TbClipboardCheck });
  }

  const handleAction = (action: LiveHeaderMenuAction) => {
    if (action === "extend_deadline") requestExtendDeadline();
    else if (action === "settings") openSettings();
    else if (action === "my_evaluations") openMyEvaluations();
  };

  return { actions, handleAction };
}
