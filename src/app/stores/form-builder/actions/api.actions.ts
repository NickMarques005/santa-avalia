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
import { fetchFormRevisionApi, revisionScopeOf } from "@/resources/api/services/forms/formRevision.api";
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
  loadForm: async (formId: string, options?: { silent?: boolean }) => {
    if (inFlightLoadFormId === formId && inFlightLoadPromise) {
      return inFlightLoadPromise;
    }

    const loadPromise = (async () => {
    try {
      set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          isLoading: !options?.silent,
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
      // Zera já os timers (checkpoint/screenshot) do form anterior — não podem disparar durante os awaits abaixo.
      resetCheckpointState(get());

      // Inicializa tema do formulário (ou usa padrão)
      const themeToSet = form.theme || { color: "blue" };
      get().setTheme(themeToSet);

      // Carregamento de configurações
      if (form.settings) {
        get().setSettings(form.settings);
      } else {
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

      // Revisão aberta (form publicado sendo editado): o builder trabalha no RASCUNHO — seções (no evento o Y.Doc do
      // servidor também hidrata dele; na biblioteca só daqui), pontuação e configurações vêm de GET …/revision.
      const revisionScope = revisionScopeOf(form);
      const hasOpenRevision = revisionScope !== undefined && !!form.revisionState;
      if (hasOpenRevision) {
        const { draft } = await fetchFormRevisionApi(revisionScope, form.id);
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
        hasOpenRevision ? { settings: get().settings.settings, scoring: get().scoring.config } : null,
      );

      // Busca dados relacionados se for event form
      if (form.type === "event") {
        await get().loadRelatedData();
      }

      set((state) => ({
        ...state,
        ui: {
          ...state.ui,
          isLoading: false,
          isDirty: false,
          hasUnsavedChanges: false,
          formNotFound: false,
          // Cópia de apresentação: somente leitura (edita-se a origem). Biblioteca: o backend já filtrou o dono.
          // Evento: quem decide é o servidor Yjs na conexão (não sobrescrever o que ele já mandou).
          canEditStructure:
            form.type === "presentation" ? false : form.type === "single" ? true : state.ui.canEditStructure,
        },
      }));

      // Base do checkpoint com tema/configurações/pontuação/rascunho já aplicados.
      resetCheckpointState(get());
      // Confere o screenshot ao abrir: só captura se o `sourceHash` salvo não bate com o form (aba fechada antes
      // da captura, outro colaborador, form antigo sem o campo); só sobe imagem se o topo mudou de fato.
      if (get().sections.sections.length > 0) {
        void get().refreshFormSnapshot();
      }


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
