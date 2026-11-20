import type { StateCreator } from "zustand";
import type { FormBuilderStore, VersioningActions } from "../types";
import {
  createFormVersionApi,
  fetchFormVersionApi,
  restoreFormVersionApi,
} from "@/resources/api/services/forms/formBuilder.api";
import type {
  FormBuilderVersionSnapshot,
} from "@/features/form-builder/types/form-builder-version.types";
import { hydrateSectionsYMap } from "../yjs/formYjsSchema";
import { getFormYjsConnection } from "../yjs/formYjsConnection";
import {
  triggerFormBuilderAutoSave,
  buildCheckpointSignature,
  getLastCheckpointSignature,
  recordCheckpointCreated,
} from "./persistence.actions";
import { captureAndConfirmScreenshot } from "./checkpoint.helpers";

// Fora do state reativo de propósito, mesmo padrão de `persistenceMetadata`
// (persistence.actions.ts) — só precisa ser lido por um seletor Zustand
// (`getLastVersionCreatedAt`), nunca disparar re-render sozinho.
let lastVersionCreatedAt: string | null = null;

export const getLastVersionCreatedAt = (): string | null => lastVersionCreatedAt;

/**
 * Histórico de versões restauráveis (checkpoints persistidos) — distinto do
 * undo/redo de sessão (`history.slice.ts`, em memória) e do log de
 * auditoria (não-restaurável, planejado em outro lugar). Ver decisão em
 * `src/features/form-builder/types/form-builder-version.types.ts`.
 */
export const createVersioningActions: StateCreator<
  FormBuilderStore,
  [],
  [],
  VersioningActions
> = (set, get) => ({
  refreshFormSnapshot: async () => {
    await captureAndConfirmScreenshot(get);
  },

  captureVersionSnapshot: async (trigger, options) => {
    const state = get();
    const formData = state.formData;
    // Sem permissão de editar, o backend recusa criar versão (cópia de apresentação, membro sem canManageResources).
    if (!formData?.id || !state.ui.canEditStructure) return null;

    // Padrão 3: sem `force` (checkpoint automático), só cria uma versão se
    // algo realmente mudou desde o último checkpoint — evita duplicar uma
    // versão idêntica quando o conteúdo voltou ao mesmo estado entre o
    // agendamento e o disparo (ver `scheduleCheckpoint`, persistence.actions.ts).
    // `force` (publish/manual) ignora essa guarda de propósito.
    const fullSignature = buildCheckpointSignature(state);
    if (!options?.force && fullSignature === getLastCheckpointSignature()) {
      return null;
    }

    // `captureAndConfirmScreenshot` decide sozinha (via hash de pixels) se
    // a captura é visualmente idêntica à já confirmada — nesse caso não
    // sobe imagem nova, só devolve o `formSnapshot` atual. Chamar sempre
    // que uma versão vai ser criada é o suficiente pra nunca acumular
    // screenshots redundantes, mesmo quando a mudança de conteúdo ficou
    // fora do recorte visível do thumbnail (ver `captureFormSnapshot.helper.ts`).
    let snapshotForVersion = formData.formSnapshot ?? null;
    const captured = await captureAndConfirmScreenshot(get);
    if (captured) {
      snapshotForVersion = captured;
    }
    // Falha na captura: segue com o `formSnapshot` que já estava
    // confirmado (mesmo que desatualizado) — nunca bloqueia a versão.

    // Saída do builder direto pra outro form: se o store já trocou de form
    // durante a captura, a versão usa o estado lido no início.
    const latest = get().formData?.id === formData.id ? get() : state;
    const latestFormData = latest.formData ?? formData;
    const eventId = latestFormData.type === "event" ? (latestFormData.eventId ?? null) : null;

    const snapshot: FormBuilderVersionSnapshot = {
      title: latestFormData.title,
      sections: latest.sections.sections,
      header: latestFormData.header,
      theme: latest.theme,
      settings: latest.settings.settings,
      scoring: latest.scoring.config,
      formSnapshot: snapshotForVersion,
    };

    // Recalcula a assinatura sobre `latest` (pós-await), não sobre a
    // capturada no início da função — `captureAndConfirmScreenshot` chama
    // `saveChanges()` por dentro, que absorve de volta `header`/`sections`
    // com os `imageId` já movidos de `temp/` pro definitivo (ver
    // `saveChanges`, persistence.actions.ts). Gravar a assinatura antiga
    // (ainda com `temp/...`) deixava `lastCheckpointSignature` desalinhada
    // do estado real assim que essa troca de id acontecia — o próximo
    // `scheduleCheckpoint` via esse "algo mudou" (só o id normalizado, não
    // conteúdo de fato) e agendava um checkpoint fantasma ~90s depois,
    // criando uma versão praticamente idêntica com um screenshot novo
    // desnecessário.
    const finalFullSignature = buildCheckpointSignature(latest);

    try {
      const { item, created } = await createFormVersionApi(formData.id, snapshot, trigger, eventId);
      recordCheckpointCreated(finalFullSignature);
      if (created) {
        lastVersionCreatedAt = new Date().toISOString();
      }
      return item;
    } catch (error) {
      // Checkpoint é best-effort — nunca deve quebrar o fluxo que o
      // disparou (publish, checkpoint automático).
      console.warn("[versioning] Falha ao salvar checkpoint:", error);
      return null;
    }
  },

  restoreVersion: async (versionId: string) => {
    const state = get();
    const formData = state.formData;
    if (!formData?.id) {
      throw new Error("Formulário não carregado.");
    }

    if (formData.type === "single") {
      // Endpoint dedicado — o backend já aplica e persiste o snapshot num
      // único request (`updateFormService` internamente), sem depender do
      // autosave debounced pra confirmar a restauração no servidor.
      const restored = await restoreFormVersionApi(formData.id, versionId);

      set((s) => ({
        ...s,
        formData: restored,
        sections: { sections: restored.sections ?? [] },
        theme: restored.theme ?? s.theme,
        settings: restored.settings ? { settings: restored.settings } : s.settings,
        scoring: restored.scoring ? { ...s.scoring, config: restored.scoring } : s.scoring,
        ui: {
          ...s.ui,
          isDirty: false,
          hasUnsavedChanges: false,
        },
      }));

      get().clearHistory();
      return;
    }

    // `type:"event"` — sem endpoint de restore no backend (estrutura vive no
    // Y.Doc). Busca o snapshot e aplica sections via transação Yjs; os
    // campos fora do Y.Doc seguem pelo autosave REST normal.
    const eventId = formData.eventId ?? null;
    const { snapshot } = await fetchFormVersionApi(formData.id, versionId, eventId);

    // Sections vivem no Y.Doc pra forms `event` — um `set()` puro seria
    // sobrescrito pelo próximo sync remoto. Restaura via transação Yjs
    // única (broadcast automático + undo-groupável); `hydrateSectionsYMap`
    // já faz exatamente "substituir todo o conteúdo do Y.Doc por este
    // array", mesma semântica que um restore de versão precisa.
    const connection = getFormYjsConnection();
    if (!connection) {
      throw new Error(
        "Conexão de colaboração não está ativa — não é possível restaurar agora.",
      );
    }
    hydrateSectionsYMap(connection.doc, snapshot.sections);

    set((s) => ({
      ...s,
      formData: s.formData
        ? { ...s.formData, title: snapshot.title, header: snapshot.header ?? s.formData.header }
        : s.formData,
      theme: snapshot.theme ?? s.theme,
      settings: snapshot.settings ? { settings: snapshot.settings } : s.settings,
      scoring: snapshot.scoring
        ? { ...s.scoring, config: snapshot.scoring }
        : s.scoring,
      ui: {
        ...s.ui,
        isDirty: true,
        hasUnsavedChanges: true,
      },
    }));

    // Depois de um restore, a pilha de undo/redo de sessão fica obsoleta —
    // evita "Ctrl+Z" desrestaurar pra um momento que o restore pulou.
    get().clearHistory();

    triggerFormBuilderAutoSave(get(), false);
  },

  getLastVersionCreatedAt,
});
