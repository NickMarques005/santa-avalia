import type { WebsocketProvider } from "y-websocket";
import type {
  CollaborationActor,
  CollaborationEntry,
} from "@/shared/types/collaboration/collaboration.types";
import type {
  FormBuilderAwarenessState,
  FormBuilderDraggingState,
  FormBuilderField,
  FormBuilderTargetType,
} from "@/features/form-builder/types/awareness.types";

export interface FormBuilderYjsContextValue {
  // null enquanto não conectado (forms "single", ou "event" sem formId/user ainda)
  provider: WebsocketProvider | null;
  // true só para formulários "event" — usado por quem consome pra decidir
  // se deve montar UI de colaboração (awareness) ou não.
  isCollaborative: boolean;
  // Awareness (cursor/foco dentro do documento) — ver
  // `useFormBuilderAwareness`, computado uma única vez aqui e repassado por
  // contexto pra não duplicar a assinatura em `provider.awareness` por
  // componente consumidor.
  entriesByObject: Map<string, CollaborationEntry<FormBuilderTargetType, FormBuilderField>[]>;
  // Presence de nível de documento (quem está conectado agora, com ou sem
  // foco em um campo) — ver `useFormBuilderAwareness.activeActors`.
  activeActors: CollaborationActor[];
  // Drags remotos em andamento agora (feature nova da Fase 3) — ver
  // `useFormBuilderAwareness.remoteDragging`.
  remoteDragging: FormBuilderAwarenessState[];
  setFocusedItem: (item: FormBuilderAwarenessState["focusedItem"]) => void;
  setDraggingState: (dragging: FormBuilderDraggingState | null) => void;
}

export interface FormBuilderYjsProviderProps {
  children: React.ReactNode;
}
