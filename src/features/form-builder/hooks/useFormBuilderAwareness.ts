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
 * Adapta o Awareness do Yjs (`provider.awareness`) ao formato `CollaborationEntry` usado no resto do app,
 * para reaproveitar `ObjectPresenceBadge`/`RemoteEditIndicator`. Ao contrário do `useCollaboration`
 * (Socket.io), o transporte é o próprio y-websocket da conexão Yjs (`yjs/formYjsConnection.ts`): não há
 * room/domain, o escopo é o documento do formulário.
 *
 * `setFocusedItem` publica o estado local; chame ao focar um campo de seção ou pergunta. Ao sair, use
 * `releaseFocusedItem`: o usuário tem UM foco só, e o blur do campo anterior costuma chegar DEPOIS do foco do
 * próximo (ex.: título → descrição do cabeçalho) — limpar sem conferir apagaria o foco novo.
 */
export function useFormBuilderAwareness(provider: WebsocketProvider | null): {
  entriesByObject: Map<string, CollaborationEntry<FormBuilderTargetType, FormBuilderField>[]>;
  activeActors: FormBuilderAwarenessState["actor"][];
  remoteDragging: FormBuilderAwarenessState[];
  setFocusedItem: (item: FormBuilderAwarenessState["focusedItem"]) => void;
  releaseFocusedItem: (item: NonNullable<FormBuilderAwarenessState["focusedItem"]>) => void;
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

  // Todos os conectados ao documento, com ou sem foco em campo — presença do documento inteiro
  // (ex.: "Colaborando agora"). `entriesByObject` cobre só quem está focado em um item.
  const activeActors = useMemo(() => {
    const seen = new Map<string, FormBuilderAwarenessState["actor"]>();
    states.forEach((state) => {
      if (state.actor.id === user?.id) return;
      if (!seen.has(state.actor.id)) seen.set(state.actor.id, state.actor);
    });
    return Array.from(seen.values());
  }, [states, user?.id]);

  // Drags remotos em andamento (nunca inclui o próprio usuário). Alimenta o overlay de stack de drag e o
  // esmaecimento local dos itens que outra pessoa está arrastando.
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

  /** Limpa o foco só se ainda for `item` (mesmo tipo e id; e o mesmo campo, quando informado). */
  const releaseFocusedItem = useCallback(
    (item: NonNullable<FormBuilderAwarenessState["focusedItem"]>) => {
      const current = (provider?.awareness.getLocalState() as FormBuilderAwarenessState | null)?.focusedItem;
      if (!current || current.type !== item.type || current.id !== item.id) return;
      if (item.field && current.field !== item.field) return;
      setFocusedItem(undefined);
    },
    [provider, setFocusedItem],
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

  return { entriesByObject, activeActors, remoteDragging, setFocusedItem, releaseFocusedItem, setDraggingState };
}
