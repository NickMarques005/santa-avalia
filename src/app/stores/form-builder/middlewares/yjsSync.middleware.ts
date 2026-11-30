import type * as Y from "yjs";
import type { FormBuilderStore } from "../types";
import { getFormYjsConnection } from "../yjs/formYjsConnection";
import {
  createContentYMap,
  createSectionYMap,
  getSectionContentYMap,
  getSectionsYMap,
} from "../yjs/formYjsSchema";

/**
 * Espelha no Y.Doc as actions estruturais do Zustand (seções/conteúdo) de forms `type: "event"`. Como o
 * `history.middleware.ts`, é chamado explicitamente logo após cada `set()`.
 *
 * Escopo:
 *  - Toda a árvore de seções/conteúdo entra no Y.Doc, inclusive edição de campos: dois professores editando
 *    perguntas diferentes ao mesmo tempo é o caso que o Yjs resolve. Isso inclui `weight`, `rubric` e
 *    `gridWeights`; só `FormScoringConfig` global (escala/autoDistribute), Settings e Theme vão por REST.
 *  - A sincronização roda sempre, independente de `recordToHistory`. Undo local e convergência CRDT são
 *    coisas separadas: as sub-chamadas de `duplicate()`/`deleteSelected()` não viram passo de undo, mas
 *    precisam chegar ao documento.
 *  - Ao inserir/remover/duplicar, todo handler regrava o `order` de todos os irmãos do nível
 *    (`syncAllSectionOrders`/`syncSectionContentOrders`). O Zustand já renormaliza a ordem inteira a cada
 *    mudança, e regravar é barato (`.set("order", n)` por Y.Map) e mais robusto que descobrir o que mudou.
 */

type SyncHandler = (
  doc: Y.Doc,
  store: FormBuilderStore,
  args: unknown[],
  result: unknown,
) => void;

function findSectionMap(doc: Y.Doc, sectionId: string) {
  return getSectionsYMap(doc).get(sectionId);
}

/** Cria (se ainda não existir) ou atualiza todos os campos de uma seção a partir do Zustand pós-mutação. */
function syncSectionFields(doc: Y.Doc, store: FormBuilderStore, sectionId: string): void {
  const section = store.getSectionById(sectionId);
  if (!section) return;

  const sectionsMap = getSectionsYMap(doc);
  const existing = sectionsMap.get(sectionId);
  if (!existing) {
    sectionsMap.set(sectionId, createSectionYMap(section));
    return;
  }
  for (const [key, value] of Object.entries(section)) {
    if (key === "content") continue;
    existing.set(key, value ?? null);
  }
}

/** Resincroniza `order` de todas as seções — cobre qualquer reindexação de irmãos. */
function syncAllSectionOrders(doc: Y.Doc, store: FormBuilderStore): void {
  for (const section of store.sections.sections) {
    findSectionMap(doc, section.id)?.set("order", section.order);
  }
}

function removeSectionFromDoc(doc: Y.Doc, sectionId: string): void {
  getSectionsYMap(doc).delete(sectionId);
}

/** Cria/atualiza uma seção e resincroniza a ordem de todas — operação composta usada pela maioria das actions de seção. */
function syncSection(doc: Y.Doc, store: FormBuilderStore, sectionId: string): void {
  syncSectionFields(doc, store, sectionId);
  syncAllSectionOrders(doc, store);
}

function syncSectionsBulk(doc: Y.Doc, store: FormBuilderStore, sectionIds: string[]): void {
  sectionIds.forEach((id) => syncSectionFields(doc, store, id));
  syncAllSectionOrders(doc, store);
}

/** Cria (se ainda não existir) ou atualiza todos os campos de um item de conteúdo a partir do Zustand pós-mutação. */
function syncContentFields(
  doc: Y.Doc,
  store: FormBuilderStore,
  sectionId: string,
  contentId: string,
): void {
  const content = store.getContentById(sectionId, contentId);
  const sectionMap = findSectionMap(doc, sectionId);
  if (!content || !sectionMap) return;

  const contentYMap = getSectionContentYMap(sectionMap);
  const existing = contentYMap.get(contentId);
  if (!existing) {
    contentYMap.set(contentId, createContentYMap(content));
    return;
  }
  for (const [key, value] of Object.entries(content)) {
    existing.set(key, value ?? null);
  }
}

/** Resincroniza `order` de todo o conteúdo de uma seção. */
function syncSectionContentOrders(doc: Y.Doc, store: FormBuilderStore, sectionId: string): void {
  const section = store.getSectionById(sectionId);
  const sectionMap = findSectionMap(doc, sectionId);
  if (!section || !sectionMap) return;

  const contentYMap = getSectionContentYMap(sectionMap);
  for (const item of section.content) {
    contentYMap.get(item.id)?.set("order", item.order);
  }
}

function syncAllContentOrders(doc: Y.Doc, store: FormBuilderStore): void {
  for (const section of store.sections.sections) {
    syncSectionContentOrders(doc, store, section.id);
  }
}

function removeContentFromDoc(doc: Y.Doc, sectionId: string, contentId: string): void {
  const sectionMap = findSectionMap(doc, sectionId);
  if (!sectionMap) return;
  getSectionContentYMap(sectionMap).delete(contentId);
}

/** Cria/atualiza um item de conteúdo e resincroniza a ordem da seção — operação composta usada pela maioria das actions de conteúdo. */
function syncContent(
  doc: Y.Doc,
  store: FormBuilderStore,
  sectionId: string,
  contentId: string,
): void {
  syncContentFields(doc, store, sectionId, contentId);
  syncSectionContentOrders(doc, store, sectionId);
}

function syncContentBulk(
  doc: Y.Doc,
  store: FormBuilderStore,
  sectionId: string,
  contentIds: string[],
): void {
  contentIds.forEach((id) => syncContentFields(doc, store, sectionId, id));
  syncSectionContentOrders(doc, store, sectionId);
}

/**
 * Remove um item de conteúdo de onde quer que ele esteja no Y.Doc (a seção
 * de origem, pós-mutação no Zustand, não é mais rastreável a partir do
 * item) e o insere/atualiza na seção de destino.
 */
function moveContentAcrossDoc(
  doc: Y.Doc,
  store: FormBuilderStore,
  contentId: string,
  targetSectionId: string,
): void {
  const sectionsMap = getSectionsYMap(doc);
  sectionsMap.forEach((sectionMap) => {
    getSectionContentYMap(sectionMap).delete(contentId);
  });
  syncContentFields(doc, store, targetSectionId, contentId);
}

const YJS_SYNC_ACTION_MAP: Record<string, SyncHandler> = {
  // Seções
  addSection: (doc, store, _args, result) => syncSection(doc, store, result as string),
  addSectionAfter: (doc, store, _args, result) => syncSection(doc, store, result as string),
  // As actions de scoring usam `updateSection` para trocar o `content` inteiro (pesos/rubricas recalculados
  // em lote). `syncSectionFields` ignora `content` (vive num Y.Map aninhado), então ele é sincronizado aqui;
  // senão o próximo `observeDeep` puxaria o Y.Doc desatualizado e zeraria o scoring recém-aplicado.
  updateSection: (doc, store, args) => {
    const [sectionId, updates] = args as [string, { content?: { id: string }[] }];
    syncSectionFields(doc, store, sectionId);
    if (updates.content) {
      syncContentBulk(doc, store, sectionId, updates.content.map((item) => item.id));
    }
  },
  moveSection: (doc, store) => syncAllSectionOrders(doc, store),
  removeSection: (doc, _store, args) => removeSectionFromDoc(doc, (args as [string])[0]),
  removeMultipleSections: (doc, _store, args) =>
    (args[0] as string[]).forEach((id) => removeSectionFromDoc(doc, id)),
  duplicateSection: (doc, store, _args, result) => syncSection(doc, store, result as string),
  duplicateMultipleSections: (doc, store, _args, result) =>
    syncSectionsBulk(doc, store, result as string[]),
  reorderSections: (doc, store) => syncAllSectionOrders(doc, store),
  updateSectionEndAction: (doc, store, args) =>
    syncSectionFields(doc, store, (args as [string])[0]),
  updateSectionFlow: (doc, store, args) =>
    syncSectionFields(doc, store, (args as [string])[0]),
  resetAllEndActions: (doc, store) => {
    for (const section of store.sections.sections) {
      syncSectionFields(doc, store, section.id);
    }
  },

  // Conteúdo
  addQuestion: (doc, store, args, result) =>
    syncContent(doc, store, (args as [string])[0], result as string),
  addQuestionAfter: (doc, store, args, result) =>
    syncContent(doc, store, (args as [string])[0], result as string),
  addQuestionToSectionEnd: (doc, store, args, result) =>
    syncContent(doc, store, (args as [string])[0], result as string),
  updateQuestion: (doc, store, args) => {
    const [sectionId, questionId] = args as [string, string];
    syncContentFields(doc, store, sectionId, questionId);
  },
  changeQuestionType: (doc, store, args) => {
    const [sectionId, questionId] = args as [string, string];
    syncContentFields(doc, store, sectionId, questionId);
  },
  toggleQuestionRequired: (doc, store, args) => {
    const [sectionId, questionId] = args as [string, string];
    syncContentFields(doc, store, sectionId, questionId);
  },
  addTitleDescription: (doc, store, args, result) =>
    syncContent(doc, store, (args as [string])[0], result as string),
  addTitleDescriptionAfter: (doc, store, args, result) =>
    syncContent(doc, store, (args as [string])[0], result as string),
  updateTitleDescription: (doc, store, args) => {
    const [sectionId, itemId] = args as [string, string];
    syncContentFields(doc, store, sectionId, itemId);
  },
  addImage: (doc, store, args, result) =>
    syncContent(doc, store, (args as [string])[0], result as string),
  addImageAfter: (doc, store, args, result) =>
    syncContent(doc, store, (args as [string])[0], result as string),
  updateImage: (doc, store, args) => {
    const [sectionId, itemId] = args as [string, string];
    syncContentFields(doc, store, sectionId, itemId);
  },
  addVideo: (doc, store, args, result) =>
    syncContent(doc, store, (args as [string])[0], result as string),
  addVideoAfter: (doc, store, args, result) =>
    syncContent(doc, store, (args as [string])[0], result as string),
  updateVideo: (doc, store, args) => {
    const [sectionId, itemId] = args as [string, string];
    syncContentFields(doc, store, sectionId, itemId);
  },
  // Zustand reindexa (`reorderContent`) os irmãos remanescentes após remover
  // — resincroniza a ordem da seção também, não só o delete.
  removeContent: (doc, store, args) => {
    const [sectionId, itemId] = args as [string, string];
    removeContentFromDoc(doc, sectionId, itemId);
    syncSectionContentOrders(doc, store, sectionId);
  },
  removeMultipleContents: (doc, store, args) => {
    const [sectionId, itemIds] = args as [string, string[]];
    itemIds.forEach((id) => removeContentFromDoc(doc, sectionId, id));
    syncSectionContentOrders(doc, store, sectionId);
  },
  addContent: (doc, store, args, result) => {
    if (!result) return;
    const [sectionId] = args as [string];
    syncContent(doc, store, sectionId, result as string);
  },
  addMultipleContent: (doc, store, args, result) => {
    const [sectionId] = args as [string];
    syncContentBulk(doc, store, sectionId, result as string[]);
  },
  duplicateContent: (doc, store, args, result) => {
    const [sectionId] = args as [string];
    syncContent(doc, store, sectionId, result as string);
  },
  duplicateMultipleContents: (doc, store, args, result) => {
    const [sectionId] = args as [string];
    syncContentBulk(doc, store, sectionId, result as string[]);
  },
  reorderContent: (doc, store, args) => syncSectionContentOrders(doc, store, (args as [string])[0]),
  moveContent: (doc, store, args) => syncSectionContentOrders(doc, store, (args as [string])[0]),
  moveContentToSection: (doc, store, args) => {
    const [itemId, targetSectionId] = args as [string, string];
    moveContentAcrossDoc(doc, store, itemId, targetSectionId);
    syncAllContentOrders(doc, store);
  },
  moveMultipleContentsToSection: (doc, store, args) => {
    const [itemIds, targetSectionId] = args as [string[], string];
    itemIds.forEach((id) => moveContentAcrossDoc(doc, store, id, targetSectionId));
    syncAllContentOrders(doc, store);
  },
};

/**
 * Dispatcher para actions cobertas por `recordHistory` — chamar
 * incondicionalmente logo após `set()` em cada action de
 * `sections.slice.ts`/`content.slice.ts` (não dentro do `if (recordToHistory)`,
 * ver decisão de escopo #2 acima).
 */
export function syncFormToYDoc(
  store: FormBuilderStore,
  actionName: string,
  args: unknown[],
  result: unknown,
): void {
  if (store.formData?.type !== "event") return;

  const connection = getFormYjsConnection();
  if (!connection || connection.formId !== store.formData.id) return;

  const handler = YJS_SYNC_ACTION_MAP[actionName];
  if (!handler) return;

  connection.doc.transact(() => {
    handler(connection.doc, store, args, result);
  }, connection.userId);
}

/**
 * Sync para as actions de paste/clipboard (`edit.actions.ts`) que usam `setSections()`/`recordState()`
 * direto em vez de `recordHistory`: `pasteSections`, `pasteContents`, `pasteAfterItem`,
 * `pasteBeforeItem`, `removeClipboardSourceItems`.
 */
function withYjsTransaction(store: FormBuilderStore, fn: (doc: Y.Doc) => void): void {
  if (store.formData?.type !== "event") return;
  const connection = getFormYjsConnection();
  if (!connection || connection.formId !== store.formData.id) return;
  connection.doc.transact(() => fn(connection.doc), connection.userId);
}

export function syncSectionsAddedToYDoc(store: FormBuilderStore, sectionIds: string[]): void {
  withYjsTransaction(store, (doc) => syncSectionsBulk(doc, store, sectionIds));
}

/**
 * Sincroniza peso de seção e pesos/rubricas das questões de um conjunto de seções já atualizado no Zustand.
 * Usado pelas actions de scoring em lote de `scoring.slice.ts` (`setSectionWeight`, `enable/disableSectionWeight`,
 * `distributeWeightsEquallyBetweenSections`, `normalizeSectionWeights`), que usam `setSections()` por mexerem
 * em várias seções de uma vez.
 */
export function syncSectionsWeightUpdatedToYDoc(
  store: FormBuilderStore,
  sectionIds: string[],
): void {
  withYjsTransaction(store, (doc) => {
    sectionIds.forEach((id) => {
      syncSectionFields(doc, store, id);
      const section = store.getSectionById(id);
      if (section) {
        syncContentBulk(doc, store, id, section.content.map((c) => c.id));
      }
    });
  });
}

export function syncSectionsRemovedFromYDoc(store: FormBuilderStore, sectionIds: string[]): void {
  withYjsTransaction(store, (doc) => sectionIds.forEach((id) => removeSectionFromDoc(doc, id)));
}

export function syncContentAddedToYDoc(
  store: FormBuilderStore,
  sectionId: string,
  contentIds: string[],
): void {
  withYjsTransaction(store, (doc) => syncContentBulk(doc, store, sectionId, contentIds));
}

export function syncContentRemovedFromYDoc(
  store: FormBuilderStore,
  sectionId: string,
  contentIds: string[],
): void {
  withYjsTransaction(store, (doc) =>
    contentIds.forEach((id) => removeContentFromDoc(doc, sectionId, id)),
  );
}
