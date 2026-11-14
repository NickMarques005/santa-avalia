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
import { patchFormRevisionApi } from "@/resources/api/services/forms/formRevision.api";
import { buildRevisionDraftPatch, markRevisionDraftPatchSaved } from "../helpers/revisionDraftSync.helpers";
import { isFormStructureLocked } from "@/features/form/helpers/isFormStructureLocked.helper";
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

// Último `formSnapshot` já confirmado no backend — evita reenviar a mesma
// referência (temp do Cloudinary já consumida/movida na primeira vez) em
// todo autosave subsequente, já que `formSnapshot` só muda via
// `setFormSnapshot` (captura/publish), não a cada edição de título/conteúdo.
// `undefined` = ainda não inicializado (antes do primeiro `loadForm`).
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

    if (!formData?.id || !state.ui.hasUnsavedChanges) {
      return;
    }

    // Estrutura (sections/content) só entra no PATCH REST para forms
    // `type:"single"` — em `type:"event"` ela já autosalva via o Y.Doc
    // (RDN Completo §4/§7), este PATCH cobre só title/description/header/
    // settings/scoring/theme.
    // `formSnapshot` só entra no payload quando mudou desde o último save
    // confirmado — reenviá-lo em todo autosave (título, descrição, etc.)
    // sobrecarrega o backend à toa e reaponta pra uma referência temp do
    // Cloudinary que já foi consumida/movida na primeira vez (causa do 500
    // "Resource not found" em saves subsequentes).
    const snapshotChanged = formData.formSnapshot !== lastSyncedFormSnapshot;

    // Revisão aberta: pontuação e configurações são do RASCUNHO (PATCH …/revision) — o form publicado só recebe
    // metadados (o backend recusa estrutura/pontuação/config nele com 409 FORM_REVISION_OPEN). Sem revisão, form
    // publicado não recebe `scoring` (congelado; o backend recusaria o PATCH inteiro).
    const revisionOpen = formData.type === "event" && !!formData.eventId && !!formData.revisionState;
    const scoringFrozen = revisionOpen || isFormStructureLocked(formData.status);
    // Só os campos alterados desde o último estado confirmado — colaboradores da mesma revisão não se sobrescrevem.
    const revisionPatch = revisionOpen
      ? buildRevisionDraftPatch({ settings: state.settings.settings, scoring: state.scoring.config })
      : null;

    const payload: PatchFormPayload = {
      title: formData.title,
      description: formData.description,
      header: formData.header,
      ...(revisionOpen ? {} : { settings: state.settings.settings }),
      ...(scoringFrozen ? {} : { scoring: state.scoring.config }),
      theme: state.theme,
      ...(snapshotChanged ? { formSnapshot: formData.formSnapshot } : {}),
      ...(formData.type === "single" ? { sections: state.sections.sections } : {}),
    };

    try {
      set((s) => ({
        ...s,
        ui: {
          ...s.ui,
          isSaving: true,
          error: null,
        },
      }));

      const [updated] = await Promise.all([
        patchFormApi(formData.id, payload),
        revisionPatch
          ? patchFormRevisionApi(formData.eventId!, formData.id, revisionPatch).then(() =>
              markRevisionDraftPatchSaved(revisionPatch),
            )
          : Promise.resolve(null),
      ]);
      const savedAt = updated.updatedAt ?? new Date().toISOString();

      persistenceMetadata.lastSavedAt = savedAt;
      if (snapshotChanged) {
        // Rebaseia com o `formSnapshot` CONFIRMADO pelo backend (já movido
        // de temp/ pro id permanente quando aplicável), não com o que foi
        // enviado — sem isso `lastSyncedFormSnapshot` (e o estado local)
        // ficavam travados no id temp para sempre, mesmo depois do backend
        // já ter movido o asset. Necessário pro fluxo de checkpoint
        // (`captureVersionSnapshot`, versioning.actions.ts) conseguir
        // reaproveitar o id permanente numa versão em vez de reenviar um
        // temp/ já consumido.
        lastSyncedFormSnapshot = updated.formSnapshot ?? formData.formSnapshot;
      }

      set((s) => {
        // Absorve de volta o `header`/`sections`/`formSnapshot` que o
        // backend devolveu no PATCH — importante pros campos de imagem
        // (`bannerImageId`, `imageReferenceImageId`, `formSnapshot.imageId`):
        // depois que o backend move uma imagem de `temp/` pra definitivo, o
        // `imageId` muda no banco, e sem isto o frontend continuaria
        // reenviando o `imageId` de `temp/` antigo em todo autosave
        // seguinte (mesma classe de bug que já causou 500 "Resource not
        // found" com `formSnapshot`, corrigido lá com o guard
        // `lastSyncedFormSnapshot` acima).
        //
        // Só absorve `header`/`sections` se nada mudou localmente desde que
        // este payload foi enviado (comparação com o que foi de fato
        // mandado, não com o estado no momento da resposta) — evita
        // sobrescrever uma edição concorrente feita enquanto o PATCH estava
        // em voo. `formSnapshot` não tem essa concorrência (só muda via
        // `setFormSnapshot`, nunca por digitação do usuário), absorve direto.
        const headerUnchanged =
          payload.header !== undefined &&
          JSON.stringify(s.formData?.header) === JSON.stringify(payload.header);
        const sectionsUnchanged =
          payload.sections !== undefined &&
          JSON.stringify(s.sections.sections) === JSON.stringify(payload.sections);

        return {
          ...s,
          formData: s.formData
            ? {
                ...s.formData,
                updatedAt: savedAt,
                ...(headerUnchanged && updated.header
                  ? { header: updated.header }
                  : {}),
                ...(sectionsUnchanged && updated.sections
                  ? { sections: updated.sections }
                  : {}),
                ...(snapshotChanged ? { formSnapshot: updated.formSnapshot ?? null } : {}),
              }
            : null,
          sections:
            sectionsUnchanged && updated.sections
              ? { sections: updated.sections }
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

// Cadência do checkpoint automático (versão + screenshot juntos, Padrão 3):
// debounce resetável de 90s (edições seguidas reagendam), com um teto
// máximo de 20min desde o último checkpoint — se o usuário editar
// continuamente sem nunca dar 90s de pausa, força um checkpoint na próxima
// edição em vez de deixar a sessão inteira sem nenhum ponto de restauração.
// Fora do state reativo de propósito, mesmo padrão de `persistenceMetadata`
// acima.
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

/** Chamado por `loadForm` — sem isso, o timer/assinatura de um form anterior
 * (já vencidos) criariam um checkpoint redundante ou uma recaptura de
 * imagem desnecessária na primeira edição do form recém-aberto, em vez de
 * recomeçar do zero com a baseline do form que acabou de carregar. */
export function resetCheckpointState(store: FormBuilderStore): void {
  if (checkpointTimer) clearTimeout(checkpointTimer);
  checkpointTimer = null;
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

  // Cancela qualquer timer pendente ANTES de checar a assinatura — sem
  // isso, editar e depois desfazer (undo) de volta ao estado do último
  // checkpoint faria essa função retornar cedo (assinatura igual) e
  // deixaria o timer antigo (agendado pra um conteúdo que já não existe
  // mais) disparar mesmo assim.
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
 * Ponto único de disparo do autosave debounced — chamado a partir de
 * `recordHistory()` (history.middleware.ts) e de `updateSetting`/
 * `resetSettings` (settings.slice.ts, que não passa por recordHistory
 * porque settings não é rastreado no undo/redo). `store` já é o retorno
 * de `get()` no call-site, então `store.saveChanges` está disponível sem
 * precisar importar o hook da store aqui (evitaria import circular).
 *
 * `isStructuralChange`: seções/conteúdo, pra forms `type:"event"`, não
 * disparam este autosave REST — já sincronizam via Y.Doc (RDN Completo
 * §4/§7). Pra `type:"single"`, disparam normalmente (não tem Yjs cobrindo
 * nada). O checkpoint automático (`scheduleCheckpoint`) roda ANTES desse
 * early-return — precisa cobrir os dois tipos, inclusive edição estrutural
 * pura de `event` (que nunca chega no PATCH REST abaixo).
 */
export function triggerFormBuilderAutoSave(
  store: FormBuilderStore,
  isStructuralChange: boolean,
): void {
  if (!isAutoSaveEnabled()) return;

  scheduleCheckpoint(store);

  const isEventForm = store.formData?.type === "event";
  if (isStructuralChange && isEventForm) return;

  scheduleAutoSave(() => {
    store.saveChanges().catch((error) => {
      console.error("[autoSave] Falha ao salvar:", error);
    });
  }, getSaveInterval());
}
