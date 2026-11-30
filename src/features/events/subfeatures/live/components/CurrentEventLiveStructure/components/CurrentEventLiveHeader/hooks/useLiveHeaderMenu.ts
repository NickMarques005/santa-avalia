import { TbBan, TbClockPlus, TbEdit, TbFlagCheck, TbPlayerPlay, TbSettings } from "react-icons/tb";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import { useLiveLifecycle } from "@/features/events/subfeatures/live/contexts/LiveLifecycleContext";
import { useLiveHeaderActions } from "./useLiveHeaderActions";

export type LiveHeaderMenuAction =
  | "start"
  | "extend_deadline"
  | "complete"
  | "cancel"
  | "settings"
  | "edit";

// Ações por permissão do header ao vivo montadas pro ActionDropdown — compartilhadas entre o header desktop
// e o mobile. Voltar e notificações ficam fora do menu. As do ciclo de vida só aparecem para quem tem
// `canManageLifecycle` E quando o estado do evento permite (`lifecycle.actions`): iniciar antes só em
// "upcoming", encerrar/estender só enquanto vale, cancelar por último e em vermelho.
export function useLiveHeaderMenu(event: EventLiveData | null) {
  const { openSettings, openEdit, permissions } = useLiveHeaderActions(event);
  const { actions: lifecycle, requestStart, requestComplete, requestExtend, requestCancel } = useLiveLifecycle();

  const actions: ActionDropdownOption<LiveHeaderMenuAction>[] = [];
  if (lifecycle.canStart) actions.push({ label: "Iniciar agora", value: "start", icon: TbPlayerPlay });
  if (lifecycle.canExtend) actions.push({ label: "Estender prazo", value: "extend_deadline", icon: TbClockPlus });
  if (lifecycle.canComplete) actions.push({ label: "Encerrar evento", value: "complete", icon: TbFlagCheck });

  // Só ações de gestão: avaliador comum não tem nenhuma, então o menu (e o botão) somem para ele. "Minhas avaliações"
  // não mora aqui — é um botão na própria aba Avaliações, onde o avaliador procura.
  if (permissions?.canManageSettings) {
    actions.push({ label: "Configurações", value: "settings", icon: TbSettings });
  }

  if (permissions?.isOrganizer || permissions?.canManageResources || permissions?.canManageSettings) {
    actions.push({ label: "Editar evento", value: "edit", icon: TbEdit });
  }

  if (lifecycle.canCancel) {
    actions.push({ label: "Cancelar evento", value: "cancel", icon: TbBan, variant: "danger" });
  }

  const handleAction = (action: LiveHeaderMenuAction) => {
    switch (action) {
      case "start":
        return requestStart();
      case "extend_deadline":
        return requestExtend();
      case "complete":
        return requestComplete();
      case "cancel":
        return requestCancel();
      case "settings":
        return openSettings();
      case "edit":
        return openEdit();
    }
  };

  return { actions, handleAction };
}
