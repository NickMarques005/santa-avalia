import type { StateCreator } from "zustand";
import type {
  FormBuilderStore,
  PersistenceActions,
  PersistenceMetadata,
} from "../types";
import {
  patchFormApi,
  type PatchFormPayload,
} from "@/resources/api/services/forms/formBuilder.api";
import { patchFormRevisionApi, revisionScopeOf } from "@/resources/api/services/forms/formRevision.api";
import { buildRevisionDraftPatch, markRevisionDraftPatchSaved } from "../helpers/revisionDraftSync.helpers";
import {
  FORM_META_KEYS,
  buildFormMetaPatch,
  markFormMetaPatchSaved,
  readFormMeta,
  rebaseFormMeta,
} from "../helpers/formMetaSync.helpers";
import { isFormStructureLocked } from "@/features/form/helpers/isFormStructureLocked.helper";
import { waitForScreenshotQueue } from "./checkpoint.helpers";
import { queryClient } from "@/resources/api/queryClient";
import {
  scheduleAutoSave,
  cancelScheduledAutoSave,
} from "../helpers/autoSaveScheduler.helpers";

// Metadata de persistência (não faz parte do state principal)
const persistenceMetadata: PersistenceMetadata = {
  lastSavedAt: null,
  autoSaveEnabled: true,
  saveInterval: 5000, // 5 segundos
};

// Último `formSnapshot` confirmado pelo backend. Só reenviamos quando muda: a referência temp do Cloudinary
// é consumida no primeiro save, e o snapshot só muda via `setFormSnapshot` (captura/publish).
// `undefined` = antes do primeiro `loadForm`.
let lastSyncedFormSnapshot: PatchFormPayload["formSnapshot"] | undefined =
  undefined;

export function syncFormSnapshotBaseline(
  snapshot: PatchFormPayload["formSnapshot"],
): void {
  lastSyncedFormSnapshot = snapshot;
}

// Actions relacionadas a persistência e auto-save
export const createPersistenceActions: StateCreator<
  FormBuilderStore,
  [],
  [],
  PersistenceActions
> = (set, get) => ({
  // Salva as mudanças do formulário
  saveChanges: async () => {
    const state = get();
    const formData = state.formData;

    // Sem permissão de editar (cópia de apresentação, ou membro sem canManageResources no evento): o backend recusaria.
    if (!formData?.id || !state.ui.hasUnsavedChanges || !state.ui.canEditStructure) {
      return;
    }

    // Em `type:"event"` a estrutura (sections/content) salva pelo Y.Doc; o PATCH leva só
    // title/description/header/settings/scoring/theme — e desses, só as folhas que mudaram (formMetaSync.helpers),
    // para não desfazer o que um colaborador salvou em outro campo. Em `type:"single"` leva também as seções.
    // `formSnapshot` só vai quando mudou desde o último save confirmado: reenviar uma referência temp do
    // Cloudinary já consumida faz o backend responder 500 "Resource not found".
    const snapshotChanged = formData.formSnapshot !== lastSyncedFormSnapshot;

    // Revisão aberta: pontuação e configurações são do RASCUNHO (PATCH …/revision) — o form publicado só recebe
    // metadados (o backend recusa estrutura/pontuação/config nele com 409 FORM_REVISION_OPEN). Sem revisão, form
    // publicado não recebe `scoring` (congelado; o backend recusaria o PATCH inteiro).
    const revisionScope = revisionScopeOf(formData);
    const revisionOpen = revisionScope !== undefined && !!formData.revisionState;
    const scoringFrozen = revisionOpen || isFormStructureLocked(formData.status);
    // Só os campos alterados desde o último estado confirmado — colaboradores da mesma revisão não se sobrescrevem.
    const revisionPatch = revisionOpen
      ? buildRevisionDraftPatch({ settings: state.settings.settings, scoring: state.scoring.config })
      : null;
    // Form da biblioteca em revisão: sem Y.Doc, as seções do rascunho vão inteiras no PATCH …/revision.
    const revisionSections = revisionOpen && formData.type === "single" ? state.sections.sections : undefined;
    const revisionPayload =
      revisionPatch || revisionSections ? { ...(revisionPatch ?? {}), ...(revisionSections ? { sections: revisionSections } : {}) } : null;

    const metaKeys = FORM_META_KEYS.filter(
      (key) => !(revisionOpen && key === "settings") && !(scoringFrozen && key === "scoring"),
    );
    const metaPatch = buildFormMetaPatch(readFormMeta(state), metaKeys);
    const payload: PatchFormPayload = {
      ...(metaPatch as PatchFormPayload | null),
      ...(snapshotChanged ? { formSnapshot: formData.formSnapshot } : {}),
      ...(formData.type === "single" && !scoringFrozen ? { sections: state.sections.sections } : {}),
    };
    const hasFormPatch = Object.keys(payload).length > 0;
    // Cabeçalho local inteiro no envio: decide se o devolvido pelo servidor pode ser absorvido (abaixo).
    const sentHeader = formData.header;

    try {
      set((s) => ({
        ...s,
        ui: {
          ...s.ui,
          isSaving: true,
          error: null,
        },
      }));

      const [updated, revisionSaved] = await Promise.all([
        hasFormPatch ? patchFormApi(formData.id, payload) : Promise.resolve(null),
        revisionPayload
          ? patchFormRevisionApi(revisionScope ?? null, formData.id, revisionPayload).then((saved) => {
              if (revisionPatch) markRevisionDraftPatchSaved(revisionPatch);
              return saved;
            })
          : Promise.resolve(null),
      ]);
      // Seções que o backend devolveu do rascunho (imagens já fora de temp/), mesma regra de absorção do PATCH do form.
      const savedSections = revisionSections ? revisionSaved?.sections : updated?.sections;
      const sentSections = revisionSections ?? payload.sections;
      const savedAt = updated?.updatedAt ?? new Date().toISOString();
      if (metaPatch) markFormMetaPatchSaved(metaPatch);

      persistenceMetadata.lastSavedAt = savedAt;
      if (snapshotChanged) {
        // Rebaseia com o `formSnapshot` confirmado pelo backend (já com id permanente, fora de `temp/`), não com o
        // enviado. É esse id que `captureVersionSnapshot` (versioning.actions.ts) reaproveita na versão.
        lastSyncedFormSnapshot = updated?.formSnapshot ?? formData.formSnapshot;
      }

      set((s) => {
        // Absorve `header`/`sections`/`formSnapshot` devolvidos pelo PATCH. Quando o backend move uma imagem de
        // `temp/` para o definitivo, o `imageId` muda (`bannerImageId`, `imageReferenceImageId`,
        // `formSnapshot.imageId`) e o front precisa do novo para não reenviar o temporário.
        //
        // `header`/`sections` só são absorvidos se nada mudou localmente desde o envio, para não sobrescrever
        // edição feita com o PATCH em voo. `formSnapshot` não é editado pelo usuário e é absorvido direto.
        const headerUnchanged =
          payload.header !== undefined &&
          JSON.stringify(s.formData?.header) === JSON.stringify(sentHeader);
        // O cabeçalho absorvido é o do servidor: vira a base do próximo diff.
        if (headerUnchanged && updated?.header) rebaseFormMeta({ header: updated.header });
        const sectionsUnchanged =
          sentSections !== undefined &&
          JSON.stringify(s.sections.sections) === JSON.stringify(sentSections);

        return {
          ...s,
          formData: s.formData
            ? {
                ...s.formData,
                updatedAt: savedAt,
                ...(headerUnchanged && updated?.header
                  ? { header: updated.header }
                  : {}),
                ...(sectionsUnchanged && savedSections
                  ? { sections: savedSections }
                  : {}),
                ...(snapshotChanged ? { formSnapshot: updated?.formSnapshot ?? null } : {}),
              }
            : null,
          sections:
            sectionsUnchanged && savedSections
              ? { sections: savedSections }
              : s.sections,
          ui: {
            ...s.ui,
            isSaving: false,
            isDirty: false,
            hasUnsavedChanges: false,
          },
        };
      });

      // Telas fora do builder (ex: "Meus Formulários") que leem esse form
      // via React Query precisam invalidar pra refletir updatedAt/título
      // novos sem F5.
      queryClient.invalidateQueries({ queryKey: ["forms"] });
    } catch (error) {
      set((s) => ({
        ...s,
        ui: {
          ...s.ui,
          isSaving: false,
          error: error instanceof Error ? error : new Error(String(error)),
        },
      }));
      console.error("Erro ao salvar formulário:", error);
      throw error;
    }
  },

  discardChanges: () => {
    cancelScheduledAutoSave();
    const formData = get().formData;

    if (formData?.id) {
      get()
        .loadForm(formData.id)
        .catch((error) => {
          console.error("Erro ao descartar mudanças:", error);
        });
    } else {
      get().reset();
    }
  },

  enableAutoSave: () => {
    persistenceMetadata.autoSaveEnabled = true;
  },

  disableAutoSave: () => {
    persistenceMetadata.autoSaveEnabled = false;
    cancelScheduledAutoSave();
  },

  getLastSavedAt: () => {
    return persistenceMetadata.lastSavedAt;
  },
});

// Getters para metadata de persistência
export const getPersistenceMetadata = (): PersistenceMetadata => {
  return { ...persistenceMetadata };
};

export const isAutoSaveEnabled = (): boolean => {
  return persistenceMetadata.autoSaveEnabled;
};

export const getSaveInterval = (): number => {
  return persistenceMetadata.saveInterval;
};

export const getLastSavedAt = (): string | null => {
  return persistenceMetadata.lastSavedAt;
};

// Cadência do checkpoint automático (versão + screenshot): debounce de 90s reiniciado a cada edição, com
// teto de 20min desde o último checkpoint para quem edita sem pausa não ficar sem ponto de restauração.
// Fica fora do state reativo, como `persistenceMetadata`.
const CHECKPOINT_DEBOUNCE_MS = 90_000; // 90 segundos
const CHECKPOINT_MAX_INTERVAL_MS = 20 * 60 * 1000; // 20 minutos

let checkpointTimer: ReturnType<typeof setTimeout> | null = null;
let lastCheckpointAt: number | null = null;
// Assinatura "completa" (tudo que uma versão restaura) — decide se algo
// mudou o suficiente pra justificar um novo checkpoint. Sem isso, um
// `undo()` de volta pro mesmo estado, ou uma action que não muda nada de
// fato, contaria como "mudança" e criaria uma versão idêntica à anterior só
// porque uma action disparou.
let lastCheckpointSignature: string | null = null;
// Última contagem de seções observada — uma queda (seção inteira removida)
// é um evento de risco maior que justifica pular a espera do debounce.
let lastKnownSectionsCount: number | null = null;

/** Espelha os campos que `captureVersionSnapshot` (versioning.actions.ts) persiste na versão. */
export function buildCheckpointSignature(store: FormBuilderStore): string {
  return JSON.stringify({
    title: store.formData?.title,
    header: store.formData?.header,
    sections: store.sections.sections,
    theme: store.theme,
    settings: store.settings.settings,
    scoring: store.scoring.config,
  });
}

// Screenshot com cadência própria, mais curta que a da versão: quem edita e
// sai rápido já sai com o thumbnail certo. Sem screenshot nenhum (form que
// acabou de ganhar a 1ª seção), espera só o suficiente pra juntar a edição.
const SCREENSHOT_DEBOUNCE_MS = 15_000;
const SCREENSHOT_MISSING_DELAY_MS = 3_000;

// Se o conteúdo desenhado não mudou, a captura nem roda: `captureAndConfirmScreenshot` compara com o `sourceHash`.
let screenshotTimer: ReturnType<typeof setTimeout> | null = null;
let runScreenshot: (() => void) | null = null;

function scheduleScreenshot(store: FormBuilderStore): void {
  if (!store.formData?.id) return;
  if (screenshotTimer) clearTimeout(screenshotTimer);
  screenshotTimer = null;
  runScreenshot = null;

  if (store.sections.sections.length === 0) return;

  const delay = store.formData.formSnapshot ? SCREENSHOT_DEBOUNCE_MS : SCREENSHOT_MISSING_DELAY_MS;
  runScreenshot = () => void store.refreshFormSnapshot();
  screenshotTimer = setTimeout(() => {
    screenshotTimer = null;
    const run = runScreenshot;
    runScreenshot = null;
    run?.();
  }, delay);
}

/** Antes de fechar o form: roda já o screenshot agendado e espera a fila terminar (senão o reset o descartaria). */
export function flushScreenshot(): Promise<unknown> {
  if (screenshotTimer) clearTimeout(screenshotTimer);
  screenshotTimer = null;
  const run = runScreenshot;
  runScreenshot = null;
  run?.();
  return waitForScreenshotQueue();
}

/** Chamado por `loadForm` — sem isso, o timer/assinatura de um form anterior
 * (já vencidos) criariam um checkpoint redundante ou uma recaptura de
 * imagem desnecessária na primeira edição do form recém-aberto, em vez de
 * recomeçar do zero com a baseline do form que acabou de carregar. */
export function resetCheckpointState(store: FormBuilderStore): void {
  if (checkpointTimer) clearTimeout(checkpointTimer);
  checkpointTimer = null;
  // O loadForm já confere o screenshot logo em seguida (refreshFormSnapshot).
  if (screenshotTimer) clearTimeout(screenshotTimer);
  screenshotTimer = null;
  runScreenshot = null;
  lastCheckpointAt = Date.now();
  lastCheckpointSignature = buildCheckpointSignature(store);
  lastKnownSectionsCount = store.sections.sections.length;
}

/** Chamado por `captureVersionSnapshot` sempre que uma versão é criada com
 * sucesso, por qualquer trigger (periodic/publish/manual) — mantém a
 * assinatura em dia mesmo pra checkpoints forçados, evitando que o
 * agendamento periódico dispare de novo logo em seguida sem nenhuma
 * mudança real adicional. */
export function recordCheckpointCreated(fullSignature: string): void {
  lastCheckpointAt = Date.now();
  lastCheckpointSignature = fullSignature;
}

export function getLastCheckpointSignature(): string | null {
  return lastCheckpointSignature;
}

function scheduleCheckpoint(store: FormBuilderStore): void {
  if (!store.formData?.id) return;

  // Cancela o timer pendente antes de comparar a assinatura: se o usuário edita e desfaz de volta ao último
  // checkpoint, a função retorna cedo e o timer antigo não pode disparar.
  if (checkpointTimer) clearTimeout(checkpointTimer);
  checkpointTimer = null;

  const signature = buildCheckpointSignature(store);
  if (signature === lastCheckpointSignature) return; // nada mudou de fato

  const sectionsCount = store.sections.sections.length;
  const sectionRemoved = lastKnownSectionsCount !== null && sectionsCount < lastKnownSectionsCount;
  const overCap = lastCheckpointAt !== null && Date.now() - lastCheckpointAt >= CHECKPOINT_MAX_INTERVAL_MS;
  lastKnownSectionsCount = sectionsCount;

  const delay = sectionRemoved || overCap ? 0 : CHECKPOINT_DEBOUNCE_MS;

  checkpointTimer = setTimeout(() => {
    checkpointTimer = null;
    store.captureVersionSnapshot("periodic").catch((error) => {
      console.error("[checkpoint] Falha ao criar checkpoint automático:", error);
    });
  }, delay);
}

/**
 * Ponto único do autosave com debounce. Chamado por `recordHistory()` (history.middleware.ts) e por
 * `updateSetting`/`resetSettings` (settings.slice.ts), que não passam pelo histórico. `store` é o `get()`
 * do chamador, o que evita importar o hook da store aqui (import circular).
 *
 * `isStructuralChange`: em forms `type:"event"` mudança de seções/conteúdo não dispara o PATCH, já vai pelo
 * Y.Doc; em `type:"single"` dispara. O `scheduleCheckpoint` roda antes desse retorno, porque o checkpoint
 * cobre os dois tipos, inclusive edição estrutural de `event`.
 */
export function triggerFormBuilderAutoSave(
  store: FormBuilderStore,
  isStructuralChange: boolean,
): void {
  if (!isAutoSaveEnabled()) return;

  scheduleCheckpoint(store);
  scheduleScreenshot(store);

  const isEventForm = store.formData?.type === "event";
  if (isStructuralChange && isEventForm) return;

  scheduleAutoSave(() => {
    store.saveChanges().catch((error) => {
      console.error("[autoSave] Falha ao salvar:", error);
    });
  }, getSaveInterval());
}
