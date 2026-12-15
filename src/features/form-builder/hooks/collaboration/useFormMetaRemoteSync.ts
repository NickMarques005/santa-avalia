import { useEffect, useRef } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import {
  FORM_META_KEYS,
  mergeRemoteFormMeta,
  readFormMeta,
  type FormMetaKey,
  type FormMetaValues,
} from "@/app/stores/form-builder/helpers/formMetaSync.helpers";
import { DEFAULT_FORM_SCORING_CONFIG } from "@/shared/types/form/form-scoring.types";
import { DEFAULT_FORM_SETTINGS } from "@/shared/types/form/form-settings.types";
import type { Form } from "@/shared/types/form/form.types";
import { requestToastService } from "@/resources/toast/requestToastService";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import { useEventRoom } from "@/app/contexts/global/app/realtime/EventRoomContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useFormBuilderYjs } from "@/features/form-builder/contexts/FormBuilderYjsContext";
import type { EventSocketUpdatePayload } from "@/features/events/types/event.update.types";

const FIELD_LABELS: Record<FormMetaKey, string> = {
  title: "o nome do formulário",
  description: "a descrição do formulário",
  header: "o cabeçalho",
  theme: "o tema",
  settings: "as configurações",
  scoring: "a pontuação",
};

// Quem digita no cabeçalho salva a cada poucos segundos: o mesmo aviso (pessoa + campo) não se repete nesse intervalo
const NOTICE_COOLDOWN_MS = 60_000;
const lastNoticeAt = new Map<string, number>();

const joinLabels = (keys: FormMetaKey[]) => {
  const labels = keys.map((key) => FIELD_LABELS[key]);
  return labels.length > 1 ? `${labels.slice(0, -1).join(", ")} e ${labels[labels.length - 1]}` : labels[0];
};

/** Valores do form remoto com os mesmos padrões que o `loadForm` aplica no store. */
const toFormMeta = (form: Form): FormMetaValues => ({
  title: form.title,
  description: form.description,
  header: form.header,
  theme: form.theme || { color: "blue" },
  settings: form.settings ?? DEFAULT_FORM_SETTINGS,
  scoring: { ...DEFAULT_FORM_SCORING_CONFIG, ...(form.scoring ?? {}) },
});

/** Grava no store o que outra pessoa salvou (sem marcar alteração local nem entrar no histórico) e avisa. */
const applyRemoteFormMeta = (form: Form, actor: { id: string; name: string }) => {
  const state = useFormBuilderStore.getState();
  if (!state.formData) return;
  // Revisão aberta: pontuação e configurações são do rascunho, sincronizadas pela revisão (useFormRevisionRemoteSync).
  const keys = state.formData.revisionState
    ? FORM_META_KEYS.filter((key) => key !== "settings" && key !== "scoring")
    : FORM_META_KEYS;

  const { merged, changed, conflicts } = mergeRemoteFormMeta(readFormMeta(state), toFormMeta(form), keys);
  if (!changed.length) return;

  useFormBuilderStore.setState((current) => ({
    ...current,
    formData: current.formData
      ? {
          ...current.formData,
          ...("title" in merged ? { title: merged.title } : {}),
          ...("description" in merged ? { description: merged.description } : {}),
          ...("header" in merged ? { header: merged.header } : {}),
        }
      : current.formData,
    ...(merged.theme ? { theme: merged.theme } : {}),
    ...(merged.scoring ? { scoring: { ...current.scoring, config: merged.scoring } } : {}),
    ...(merged.settings ? { settings: { settings: merged.settings } } : {}),
  }));

  const now = Date.now();
  const fresh = changed.filter((key) => {
    if (conflicts.includes(key)) return false;
    const noticeKey = `${actor.id}:${key}`;
    if (now - (lastNoticeAt.get(noticeKey) ?? 0) < NOTICE_COOLDOWN_MS) return false;
    lastNoticeAt.set(noticeKey, now);
    return true;
  });
  if (fresh.length) requestToastService.success(`${actor.name} alterou ${joinLabels(fresh)}.`, "Formulário atualizado");
  if (conflicts.length) {
    requestToastService.success(
      `${actor.name} também alterou ${joinLabels(conflicts)} enquanto você editava. Fica a última versão salva.`,
      "Edição ao mesmo tempo",
    );
  }
};

/**
 * Campos do form fora do Y.Doc (nome, cabeçalho, tema, configurações, pontuação) que outra pessoa salvou: o PATCH
 * dela emite `form_updated` na room do evento, e aqui o store recebe o valor novo sem perder o que ainda não foi
 * salvo localmente. Só forms de evento (biblioteca não tem colaboração). Entra na room enquanto montado.
 */
export function useFormMetaRemoteSync() {
  const formId = useFormBuilderStore((state) => state.formData?.id ?? null);
  const eventId = useFormBuilderStore((state) =>
    state.formData?.type === "event" ? (state.formData.eventId ?? null) : null,
  );
  const { socket } = useSocket();
  const { joinEventRoom } = useEventRoom();
  const { user } = useUser();
  const { activeActors } = useFormBuilderYjs();

  const userIdRef = useRef(user?.id);
  userIdRef.current = user?.id;
  const actorsRef = useRef(activeActors);
  actorsRef.current = activeActors;
  // Emissões podem chegar fora de ordem: uma mais velha que a última aplicada é ignorada
  const lastAppliedAtRef = useRef(0);

  useEffect(() => {
    lastAppliedAtRef.current = 0;
  }, [formId]);

  useEffect(() => {
    if (!eventId) return;
    return joinEventRoom(eventId);
  }, [eventId, joinEventRoom]);

  useEffect(() => {
    if (!socket || !eventId || !formId) return;
    const handleUpdate = (payload: EventSocketUpdatePayload) => {
      if (payload.kind !== "resource" || payload.resourceType !== "form" || payload.resourceId !== formId) return;
      if (payload.subType !== "form_updated" || payload.updatedById === userIdRef.current || !payload.data) return;

      const form = payload.data as Form;
      const savedAt = Date.parse(form.updatedAt ?? payload.updatedAt);
      if (savedAt <= lastAppliedAtRef.current) return;
      lastAppliedAtRef.current = savedAt;

      const name = actorsRef.current.find((actor) => actor.id === payload.updatedById)?.name ?? "Outra pessoa";
      applyRemoteFormMeta(form, { id: payload.updatedById, name });
    };
    socket.on("event:update", handleUpdate);
    return () => {
      socket.off("event:update", handleUpdate);
    };
  }, [socket, eventId, formId]);
}
