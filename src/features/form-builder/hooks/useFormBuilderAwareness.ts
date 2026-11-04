import { useCallback, useEffect, useMemo, useState } from "react";
import type { WebsocketProvider } from "y-websocket";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useCollaborationEnabled } from "@/shared/hooks/collaboration/CollaborationEnabledContext";
import { getPresenceAvatarColor } from "@/shared/utils/ui/colors/getPresenceAvatarColor";
import type { CollaborationEntry } from "@/shared/types/collaboration/collaboration.types";
import type {
  FormBuilderAwarenessState,
  FormBuilderDraggingState,
  FormBuilderField,
  FormBuilderTargetType,
} from "../types/awareness.types";

/**
 * Adapta o Awareness nativo do Yjs (`provider.awareness`) pro mesmo formato
 * genérico de `CollaborationEntry` usado no resto do produto (ver
 * `progress/rdns/RDN_-_COLABORACAO_TEMPO_REAL_FORM_BUILDER.md` §3.1) —
 * permite reusar `ObjectPresenceBadge`/`RemoteEditIndicator` sem duplicar
 * componente de UI. Diferente do `useCollaboration` genérico (Socket.io),
 * aqui o transporte é o próprio provider y-websocket da conexão Yjs (ver
 * `yjs/formYjsConnection.ts`) — não existe room/domain, é escopado ao
 * documento do formulário.
 *
 * `setFocusedItem` publica o estado local (chamar ao focar/desfocar um
 * campo de seção/pergunta) — o RDN de colaboração especifica o formato do
 * awareness state mas não o setter; completado aqui como parte da
 * implementação (Tarefa 3).
 */
export function useFormBuilderAwareness(provider: WebsocketProvider | null): {
  entriesByObject: Map<string, CollaborationEntry<FormBuilderTargetType, FormBuilderField>[]>;
  activeActors: FormBuilderAwarenessState["actor"][];
  remoteDragging: FormBuilderAwarenessState[];
  setFocusedItem: (item: FormBuilderAwarenessState["focusedItem"]) => void;
  setDraggingState: (dragging: FormBuilderDraggingState | null) => void;
} {
  const { user } = useUser();
  // `collaboration.presence.formBuilder` do evento (ver BuilderPresenceGate): desligada, não publica nem lê awareness.
  const enabled = useCollaborationEnabled();
  const [states, setStates] = useState<Map<number, FormBuilderAwarenessState>>(new Map());

  useEffect(() => {
    if (!provider || !user) return;

    const awareness = provider.awareness;
    if (!enabled) {
      setStates(new Map());
      return;
    }
    awareness.setLocalState({
      actor: { id: user.id, name: user.name, avatar: user.avatar },
      color: getPresenceAvatarColor(user.id),
    } satisfies FormBuilderAwarenessState);

    const handleChange = () => {
      const next = new Map<number, FormBuilderAwarenessState>();
      awareness.getStates().forEach((state, clientId) => {
        if (state && (state as FormBuilderAwarenessState).actor) {
          next.set(clientId, state as FormBuilderAwarenessState);
        }
      });
      setStates(next);
    };

    handleChange();
    awareness.on("change", handleChange);

    return () => {
      awareness.off("change", handleChange);
      awareness.setLocalState(null);
    };
  }, [provider, user, enabled]);

  const entriesByObject = useMemo(() => {
    const map = new Map<string, CollaborationEntry<FormBuilderTargetType, FormBuilderField>[]>();
    states.forEach((state) => {
      // Nunca inclui a própria entry do usuário atual — mesma regra do
      // useCollaboration genérico (author não vê seu próprio indicador).
      if (state.actor.id === user?.id) return;
      if (!state.focusedItem) return;

      const entry: CollaborationEntry<FormBuilderTargetType, FormBuilderField> = {
        actor: state.actor,
        targetType: state.focusedItem.type,
        objectId: state.focusedItem.id,
        field: state.focusedItem.field,
      };
      const list = map.get(entry.objectId) ?? [];
      list.push(entry);
      map.set(entry.objectId, list);
    });
    return map;
  }, [states, user?.id]);

  // Todo mundo conectado ao documento agora, independente de estar com o
  // foco em algum campo — usado pra presence de nível de documento (ex:
  // "Colaborando agora" no popover de informações), diferente de
  // `entriesByObject` que só cobre quem está focado em um item específico.
  const activeActors = useMemo(() => {
    const seen = new Map<string, FormBuilderAwarenessState["actor"]>();
    states.forEach((state) => {
      if (state.actor.id === user?.id) return;
      if (!seen.has(state.actor.id)) seen.set(state.actor.id, state.actor);
    });
    return Array.from(seen.values());
  }, [states, user?.id]);

  // Todos os drags remotos em andamento agora (nunca inclui o próprio
  // usuário) — feature nova da Fase 3, não faz parte do RDN original.
  // Usado pelo overlay de stack de drag e pelo dimming local dos itens
  // sendo arrastados por outra pessoa.
  const remoteDragging = useMemo(() => {
    const result: FormBuilderAwarenessState[] = [];
    states.forEach((state) => {
      if (state.actor.id === user?.id) return;
      if (state.dragging) result.push(state);
    });
    return result;
  }, [states, user?.id]);

  const setFocusedItem = useCallback(
    (item: FormBuilderAwarenessState["focusedItem"]) => {
      if (!provider || !user || !enabled) return;
      const awareness = provider.awareness;
      const current = awareness.getLocalState() as FormBuilderAwarenessState | null;
      awareness.setLocalState({
        actor: current?.actor ?? { id: user.id, name: user.name, avatar: user.avatar },
        color: current?.color ?? getPresenceAvatarColor(user.id),
        focusedItem: item,
        dragging: current?.dragging,
      } satisfies FormBuilderAwarenessState);
    },
    [provider, user, enabled],
  );

  const setDraggingState = useCallback(
    (dragging: FormBuilderDraggingState | null) => {
      if (!provider || !user || !enabled) return;
      const awareness = provider.awareness;
      const current = awareness.getLocalState() as FormBuilderAwarenessState | null;
      awareness.setLocalState({
        actor: current?.actor ?? { id: user.id, name: user.name, avatar: user.avatar },
        color: current?.color ?? getPresenceAvatarColor(user.id),
        focusedItem: current?.focusedItem,
        dragging: dragging ?? undefined,
      } satisfies FormBuilderAwarenessState);
    },
    [provider, user, enabled],
  );

  return { entriesByObject, activeActors, remoteDragging, setFocusedItem, setDraggingState };
}
