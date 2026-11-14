import { useCallback, useEffect, useRef, useState } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { cancelScheduledAutoSave } from "@/app/stores/form-builder/helpers/autoSaveScheduler.helpers";
import { markRevisionDraftSynced, mergeRemoteRevisionDraft } from "@/app/stores/form-builder/helpers/revisionDraftSync.helpers";
import {
  discardFormRevisionApi,
  fetchFormRevisionApi,
  fetchFormRevisionDiffApi,
  fetchFormRevisionPausePreviewApi,
  openFormRevisionApi,
  publishFormRevisionApi,
  type FormRevisionDiff,
  type FormRevisionPausePreview,
  type NewQuestionsPolicy,
  type PublishFormRevisionResult,
} from "@/resources/api/services/forms/formRevision.api";
import { fetchFormByIdApi } from "@/resources/api/services/forms/formBuilder.api";
import { DEFAULT_FORM_SCORING_CONFIG } from "@/features/form/types/form-scoring.types";
import type { Form } from "@/features/form/types/form.types";
import type { FormSettings } from "@/features/form/types/form-settings.types";
import type { FormScoringConfig } from "@/features/form/types/form-scoring.types";
import { requestToastService } from "@/resources/toast/requestToastService";
import getRequestErrorMessage from "@/shared/utils/server/getServerResponseErrorMessage";
import stripApiErrorPrefix from "@/shared/utils/server/stripApiErrorPrefix";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import { useEventRoom } from "@/app/contexts/global/app/realtime/EventRoomContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import type { EventSocketUpdatePayload } from "@/features/events/types/event.update.types";

const errorMessage = (err: unknown, fallback: string) => stripApiErrorPrefix(getRequestErrorMessage(err)) || fallback;

/**
 * Aplica no store o estado de revisão vindo do servidor SEM recarregar o builder (sem loader nem reset do histórico).
 * As seções chegam pelo Y.Doc (o servidor troca o conteúdo do doc ao abrir/descartar/publicar); aqui só metadados da
 * revisão + pontuação/configurações, que vivem fora do doc — do rascunho quando há revisão aberta, do form senão.
 */
const applyRevisionState = (form: Form, source?: { settings?: FormSettings | null; scoring?: FormScoringConfig | null }) => {
  const settings = source ? source.settings : form.settings;
  const scoring = source ? source.scoring : form.scoring;
  useFormBuilderStore.setState((state) => ({
    ...state,
    formData: state.formData
      ? { ...state.formData, status: form.status, revision: form.revision, revisionState: form.revisionState ?? null }
      : state.formData,
    scoring: { ...state.scoring, config: { ...DEFAULT_FORM_SCORING_CONFIG, ...(scoring ?? {}) } },
  }));
  if (settings) useFormBuilderStore.getState().setSettings(settings);
  const state = useFormBuilderStore.getState();
  markRevisionDraftSynced(form.revisionState ? { settings: state.settings.settings, scoring: state.scoring.config } : null);
};

/** Outra pessoa salvou pontuação/configurações do rascunho: aplica o remoto sem perder o que ainda não foi salvo aqui. */
const mergeRemoteDraft = async (eventId: string, formId: string) => {
  const { draft } = await fetchFormRevisionApi(eventId, formId);
  const state = useFormBuilderStore.getState();
  const merged = mergeRemoteRevisionDraft(
    { settings: state.settings.settings, scoring: state.scoring.config },
    {
      settings: draft.settings ?? state.settings.settings,
      scoring: { ...DEFAULT_FORM_SCORING_CONFIG, ...(draft.scoring ?? {}) },
    },
  );
  useFormBuilderStore.setState((current) => ({ ...current, scoring: { ...current.scoring, config: merged.scoring } }));
  state.setSettings(merged.settings);
};

/** Recarrega só o estado de revisão (outra pessoa abriu/descartou/publicou). */
const reloadRevisionState = async (formId: string) => {
  const form = await fetchFormByIdApi(formId);
  if (form.revisionState && form.eventId) {
    const { draft } = await fetchFormRevisionApi(form.eventId, form.id);
    applyRevisionState(form, draft);
  } else {
    applyRevisionState(form);
  }
};

/** Grava o que estiver pendente (título, pontuação…) antes de uma transição da revisão. */
const flushPendingSave = async () => {
  cancelScheduledAutoSave();
  await useFormBuilderStore.getState().saveChanges();
};

// Ações da revisão do form publicado (edição durante o evento) para o builder.
export function useFormRevision() {
  const formId = useFormBuilderStore((state) => state.formData?.id ?? null);
  const eventId = useFormBuilderStore((state) => state.formData?.eventId ?? null);
  const revisionState = useFormBuilderStore((state) => state.formData?.revisionState ?? null);
  const [isWorking, setIsWorking] = useState(false);

  const run = useCallback(
    async <T,>(fn: (eventId: string, formId: string) => Promise<T>, fallback: string): Promise<T | null> => {
      if (!eventId || !formId) return null;
      setIsWorking(true);
      try {
        return await fn(eventId, formId);
      } catch (err) {
        requestToastService.error(errorMessage(err, fallback));
        return null;
      } finally {
        setIsWorking(false);
      }
    },
    [eventId, formId],
  );

  const open = useCallback(
    (pauseResponses: boolean) =>
      run(async (ev, id) => {
        await flushPendingSave();
        const result = await openFormRevisionApi(ev, id, pauseResponses);
        applyRevisionState(result.form);
        requestToastService.success(
          result.pausedCount > 0
            ? `Revisão aberta — ${result.pausedCount} avaliação(ões) com respostas pausadas.`
            : "Revisão aberta — os avaliadores seguem na versão publicada até você publicar.",
        );
        return result;
      }, "Não foi possível abrir a revisão."),
    [run],
  );

  const discard = useCallback(
    () =>
      run(async (ev, id) => {
        await flushPendingSave();
        const result = await discardFormRevisionApi(ev, id);
        applyRevisionState(result.form);
        requestToastService.success("Revisão descartada — o formulário publicado não mudou.");
        return result;
      }, "Não foi possível descartar a revisão."),
    [run],
  );

  const loadDiff = useCallback(
    (): Promise<FormRevisionDiff | null> =>
      run(async (ev, id) => {
        await flushPendingSave();
        return fetchFormRevisionDiffApi(ev, id);
      }, "Não foi possível comparar a revisão."),
    [run],
  );

  // Informativo (painel de abrir): falha silenciosa — sem toast nem `isWorking`, o painel só não mostra o aviso.
  const loadPausePreview = useCallback(async (): Promise<FormRevisionPausePreview | null> => {
    if (!eventId || !formId) return null;
    return fetchFormRevisionPausePreviewApi(eventId, formId).catch(() => null);
  }, [eventId, formId]);

  const publish = useCallback(
    (newQuestionsPolicy: NewQuestionsPolicy, confirmRemovals: boolean): Promise<PublishFormRevisionResult | null> =>
      run(async (ev, id) => {
        await flushPendingSave();
        const result = await publishFormRevisionApi(ev, id, { newQuestionsPolicy, confirmRemovals });
        applyRevisionState(result.form);
        const parts = [
          result.rescoredCount > 0 ? `${result.rescoredCount} nota(s) recalculada(s)` : null,
          result.reopenedCount > 0 ? `${result.reopenedCount} avaliação(ões) reaberta(s)` : null,
          result.unlockedCount > 0 ? `${result.unlockedCount} liberada(s)` : null,
        ].filter(Boolean);
        requestToastService.success(`Revisão ${result.revision} publicada${parts.length ? ` — ${parts.join(", ")}` : ""}.`);
        return result;
      }, "Não foi possível publicar a revisão."),
    [run],
  );

  return { revisionState, isRevisionOpen: !!revisionState, isWorking, open, discard, loadDiff, loadPausePreview, publish };
}

/**
 * Outra pessoa abriu/descartou/publicou a revisão deste form enquanto o builder estava aberto: atualiza o estado
 * (trava/destrava o canvas, pontuação e configurações certas). Entra na room do evento só enquanto montado.
 */
export function useFormRevisionRemoteSync() {
  const formId = useFormBuilderStore((state) => state.formData?.id ?? null);
  const eventId = useFormBuilderStore((state) => state.formData?.eventId ?? null);
  // Só form de evento PUBLICADO tem revisão (rascunho é editado direto).
  const isEventForm = useFormBuilderStore(
    (state) => state.formData?.type === "event" && state.formData.status === "published",
  );
  const { socket } = useSocket();
  const { joinEventRoom } = useEventRoom();
  const { user } = useUser();
  const userIdRef = useRef(user?.id);
  userIdRef.current = user?.id;

  useEffect(() => {
    if (!isEventForm || !eventId) return;
    return joinEventRoom(eventId);
  }, [isEventForm, eventId, joinEventRoom]);

  useEffect(() => {
    if (!socket || !isEventForm || !formId) return;
    const handleUpdate = (payload: EventSocketUpdatePayload) => {
      if (payload.kind !== "resource" || payload.resourceType !== "form" || payload.resourceId !== formId) return;
      if (payload.subType === "form_revision_draft_updated") {
        if (payload.updatedById === userIdRef.current || !eventId) return;
        mergeRemoteDraft(eventId, formId).catch((err) => console.error("(revisão) Falha ao aplicar o rascunho remoto:", err));
        return;
      }
      if (payload.subType !== "form_revision_opened" && payload.subType !== "form_revision_discarded" && payload.subType !== "form_revised") return;
      if (payload.updatedById === userIdRef.current) return; // a própria ação já atualizou o store
      if (payload.subType === "form_revision_opened") requestToastService.success("Uma revisão deste formulário foi aberta por outra pessoa.");
      if (payload.subType === "form_revision_discarded") requestToastService.success("A revisão deste formulário foi descartada por outra pessoa.");
      if (payload.subType === "form_revised") requestToastService.success("A revisão deste formulário foi publicada por outra pessoa.");
      reloadRevisionState(formId).catch((err) => console.error("(revisão) Falha ao recarregar o estado:", err));
    };
    socket.on("event:update", handleUpdate);
    return () => {
      socket.off("event:update", handleUpdate);
    };
  }, [socket, isEventForm, formId, eventId]);
}
