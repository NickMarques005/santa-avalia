import type { EventLifecycleActions } from "@/features/events/types/event.lifecycle.types";

export interface LiveLifecycleContextValue {
  // Quem pode agir (permissions.canManageLifecycle) E o backend mandou o estado (`lifecycle`).
  canManage: boolean;
  // O que dá para fazer AGORA; tudo `false` quando `canManage` é false.
  actions: EventLifecycleActions;
  // Alguma ação do ciclo de vida em andamento (botões mostram loading / ficam desabilitados).
  isBusy: boolean;
  // Cada `request*` abre o diálogo de confirmação correspondente; o resultado (toast, cache) é tratado aqui.
  requestStart: () => void;
  requestComplete: () => void;
  requestExtend: () => void;
  requestCancel: () => void;
}

export interface LiveLifecycleProviderProps {
  children: React.ReactNode;
}
