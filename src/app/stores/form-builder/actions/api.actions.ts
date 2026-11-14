import type { StateCreator } from "zustand";
import type { FormBuilderStore, ApiActions } from "../types";
import {
  fetchFormByIdApi,
  fetchRelatedEventApi,
} from "@/resources/api/services/forms/formBuilder.api";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { DEFAULT_FORM_SCORING_CONFIG } from "@/features/form/types/form-scoring.types";
import {
  syncFormSnapshotBaseline,
  resetCheckpointState,
} from "./persistence.actions";
import { captureAndConfirmScreenshot } from "./checkpoint.helpers";
import { fetchFormRevisionApi } from "@/resources/api/services/forms/formRevision.api";
import { markRevisionDraftSynced } from "../helpers/revisionDraftSync.helpers";

// Dedup de chamadas concorrentes pro mesmo formId — o StrictMode do React
// (dev) dispara o efeito de montagem duas vezes, e sem isso cada chamada
// gravava seu próprio snapshot "form.load" no histórico (ver `recordState`
// abaixo), inflando `history.past` pra 2+ entradas sem nenhuma edição real
// do usuário: `canUndo()` (que exige `past.length > 1`, tratando a entrada
// inicial como baseline não-desfazível) ficava `true` só de entrar na tela,
// e um `undo()` nessas condições saltava pra um snapshot que não era
// realmente "o início".
let inFlightLoadFormId: string | null = null;
let inFlightLoadPromise: Promise<void> | null = null;

/**
 * Actions relacionadas a chamadas de API
 */
export const createApiActions: StateCreator<
  FormBuilderStore,
  [],
  [],
  ApiActions
> = (set, get) => ({
  /**
   * Carrega um formulário existente por ID
   */
  loadForm: async (formId: string) => {
    if (inFlightLoadFormId === formId && inFlightLoadPromise) {
      return inFlightLoadPromise;
    }

    const loadPromise = (async () => {
    try {
      set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          isLoading: true,
          formNotFound: false,
          error: null,
        },
      }));

      let form;
      try {
        form = await fetchFormByIdApi(formId);
      } catch (error) {
        // 404 é um resultado esperado (form não existe/foi removido) —
        // não é um erro de carregamento, marca como não encontrado.
        if (error instanceof DefaultRequestError && error.status === 404) {
          set((state) => ({
            ...state,
            formData: null,
            sections: { sections: [] },
            ui: {
              ...state.ui,
              isLoading: false,
              formNotFound: true,
            },
          }));
          return;
        }
        throw error;
      }

      // Atualiza dados do formulário
      set((state) => ({
        ...state,
        formData: form,
        sections: {
          sections: form.sections || [],
        },
      }));
      // Rebaseia o snapshot recém-carregado — sem isto, o próximo autosave
      // reenviaria `form.formSnapshot` pro backend achando que mudou.
      syncFormSnapshotBaseline(form.formSnapshot ?? null);
      // Reseta o estado do checkpoint automático (assinaturas completa e
      // visual + timer) com a baseline do form recém-carregado — evita
      // herdar o vencimento/assinatura do form anterior (troca de form no
      // builder) e criar um checkpoint ou recaptura de imagem redundante na
      // primeira edição deste.
      resetCheckpointState(get());

      // Form sem nenhum screenshot ainda (nunca publicado, ou nunca ficou
      // tempo suficiente em edição pra disparar um checkpoint automático) —
      // gera um best-effort assim que entra, em vez de deixar o form sem
      // thumbnail até a próxima edição/publish. Fire-and-forget: não
      // bloqueia o load, e só cria a imagem (sem versão) — a próxima edição
      // real que gerar um checkpoint reaproveita este screenshot se o
      // conteúdo visual não tiver mudado.
      if (!form.formSnapshot && (form.sections || []).length > 0) {
        // `captureAndConfirmScreenshot` já trata falhas internamente
        // (nunca rejeita) — só dispara, sem aguardar.
        void captureAndConfirmScreenshot(get);
      }

      // Inicializa tema do formulário (ou usa padrão)
      const themeToSet = form.theme || { color: "blue" };
      get().setTheme(themeToSet);

      // Carregamento de configurações
      if (form.settings) {
        console.log("Carregando settings do formulário:", form.settings);
        get().setSettings(form.settings);
      } else {
        console.log("Formulário sem settings, usando padrão");
        // Se não tem settings, usa settings default
        get().resetSettings();
      }

      // Restaura o FormScoringConfig (scale/autoDistribute/showPointsPreview)
      // persistido no formulário — sem isto, `scoring.config` ficava com o
      // valor default (ou o do form anterior, já que o store é um singleton)
      // até o usuário mexer manualmente num controle de scoring, fazendo o
      // form parecer "sem scoring" ao entrar no builder mesmo com pesos e
      // rubricas configurados no banco.
      set((state) => ({
        ...state,
        scoring: {
          ...state.scoring,
          config: { ...DEFAULT_FORM_SCORING_CONFIG, ...(form.scoring ?? {}) },
        },
      }));

      // Revisão aberta (form publicado sendo editado durante o evento): o builder trabalha no RASCUNHO — seções
      // (o Y.Doc do servidor também hidrata dele), pontuação e configurações vêm de GET …/revision.
      if (form.type === "event" && form.eventId && form.revisionState) {
        const { draft } = await fetchFormRevisionApi(form.eventId, form.id);
        set((state) => ({
          ...state,
          sections: { sections: draft.sections ?? [] },
          scoring: {
            ...state.scoring,
            config: { ...DEFAULT_FORM_SCORING_CONFIG, ...(draft.scoring ?? {}) },
          },
        }));
        if (draft.settings) get().setSettings(draft.settings);
      }
      // Base do diff dos PATCHes de pontuação/configurações do rascunho (ver revisionDraftSync.helpers).
      markRevisionDraftSynced(
        form.type === "event" && form.revisionState
          ? { settings: get().settings.settings, scoring: get().scoring.config }
          : null,
      );

      // Busca dados relacionados se for event form
      if (form.type === "event") {
        await get().loadRelatedData();
        await get().loadCollaborators();
      }

      set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          isLoading: false,
          isDirty: false,
          hasUnsavedChanges: false,
          formNotFound: false,
        },
      }));

      console.log(
        "[setFormData] Gravando snapshot inicial do formulário adicionado!"
      );

      // Grava o snapshot recém-carregado como baseline do histórico —
      // `clearHistory()` antes garante que isto fique idempotente (sempre
      // exatamente 1 entrada em `past` após o load, nunca 2+, mesmo se
      // `loadForm` acabar rodando mais de uma vez pro mesmo form). Sem essa
      // baseline, o primeiro `undo()` real (após a primeira edição) não
      // teria pra onde voltar.
      get().clearHistory();
      get().recordState({
        type: "form.load",
        timestamp: Date.now(),
        description: `Carregar formulário "${form.title}"`,
      });
    } catch (error) {
      console.error("Erro ao carregar formulário:", error);

      set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          isLoading: false,
          error: error instanceof Error ? error : new Error(String(error)),
        },
      }));

      throw error;
    }
    })();

    inFlightLoadFormId = formId;
    inFlightLoadPromise = loadPromise;

    try {
      await loadPromise;
    } finally {
      if (inFlightLoadFormId === formId) {
        inFlightLoadFormId = null;
        inFlightLoadPromise = null;
      }
    }
  },

  /**
   * Recarrega o formulário atual
   */
  refetchForm: async () => {
    const formData = get().formData;

    if (!formData?.id) {
      console.warn("Nenhum formulário carregado para refetch");
      return;
    }

    await get().loadForm(formData.id);
  },

  loadRelatedData: async () => {
    await loadRelatedDataImpl(get, set);
  },

  loadCollaborators: async () => {
    await loadCollaboratorsImpl(get, set);
  },
});

/**
 * Implementação de loadRelatedData
 */
export const loadRelatedDataImpl = async (
  get: () => FormBuilderStore,
  set: (fn: (state: FormBuilderStore) => Partial<FormBuilderStore>) => void
) => {
  const formData = get().formData;

  if (!formData || formData.type !== "event") {
    return;
  }

  const { eventId } = formData;

  try {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        isLoadingRelated: true,
      },
    }));

    // `projects` (form vinculado a vários projetos via FormAssignment) já
    // vem embutido na resposta de `fetchFormByIdApi` — não precisa de fetch
    // à parte aqui, só o evento.
    if (eventId) {
      await fetchRelatedEventApi(eventId).then((event) => {
        get().setRelatedEvent(event);
      });
    }
  } catch (error) {
    console.error("Erro ao buscar dados relacionados:", error);
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        error: error instanceof Error ? error : new Error(String(error)),
      },
    }));
  } finally {
    set((state) => ({
      ...state,
      ui: {
        ...state.ui,
        isLoadingRelated: false,
      },
    }));
  }
};

/**
 * Implementação de loadCollaborators
 */
export const loadCollaboratorsImpl = async (
  get: () => FormBuilderStore,
  _set: (fn: (state: FormBuilderStore) => Partial<FormBuilderStore>) => void
) => {
  const formData = get().formData;

  if (!formData || formData.type !== "event") {
    return;
  }

  // `GET /forms/:id/collaborators` ainda não existe no backend — proposta
  // fechada em `progress/RDN-3M-form-builder-backend-requests.md`
  // §Collaborators (2026-09-01): wrapper fino sobre `GET /events/:id/members`
  // filtrando por `canManageResources`, ainda não implementado no servidor.
  // Chamar aqui só gera um 404 (e ruído no console) em todo load de form de
  // evento, sem nenhum consumidor de `collaborators.activeCollaborators` na
  // UI hoje (nem `CurrentBuildFormProvider` nem nenhum componente leem esse
  // campo — o indicador de presença ao vivo no builder, `CollaboratorStack`/
  // `otherActiveActors`, vem do Yjs awareness via `useFormBuilderYjs`, não
  // daqui). Reativar a chamada quando o endpoint existir no backend.
};
