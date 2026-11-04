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
 * Espelha actions estruturais do Zustand (seções/conteúdo) no Y.Doc
 * compartilhado, pra formulários `type: "event"` — ver RDN Completo §1/§7.
 * Mesmo padrão manual de `history.middleware.ts` (chamado explicitamente
 * logo após cada `set()`, não é um middleware genérico automático).
 *
 * Decisão de escopo: TODA a árvore de seções/conteúdo (incluindo edição de
 * campos existentes, não só add/remove/move/duplicate) entra no Y.Doc — a
 * tabela do RDN Completo §7 fala em "estrutura", e dois professores editando
 * o texto de perguntas diferentes ao mesmo tempo é exatamente o cenário de
 * concorrência que o Yjs existe pra resolver (RDN de colaboração §1). Isso
 * inclui `section.weight`/`question.weight`/`.rubric`/`.gridWeights` — scoring
 * por seção/questão é estrutura, não Settings/Theme (esses sim ficam de fora,
 * via REST); só o `FormScoringConfig` global (escala/autoDistribute) é REST-only.
 *
 * Decisão de escopo #2: a sincronização roda SEMPRE que a mutação acontece,
 * independente do parâmetro `recordToHistory` de cada action. Undo/redo
 * local (HistorySlice) e convergência CRDT (Y.Doc) são preocupações
 * ortogonais — uma action chamada com `recordToHistory: false` (ex.: as
 * sub-chamadas de `duplicate()`/`deleteSelected()` em `edit.actions.ts`)
 * ainda precisa refletir no documento compartilhado, só não vira um passo
 * de undo individual.
 *
 * Decisão de escopo #3: em vez de tentar recriar com precisão cirúrgica
 * qual `order` mudou em cada ação, todo handler que insere/remove/duplica
 * seção ou conteúdo resincroniza o campo `order` de TODOS os irmãos do
 * mesmo nível depois da mutação (`syncAllSectionOrders`/
 * `syncSectionContentOrders`) — os helpers de reindexação do Zustand
 * (`reorderContent`, `insertAtOrder`, os `.map((x,i)=>({...x,order:i}))`
 * espalhados pelas slices) já normalizam a ordem inteira a cada chamada, e
 * resincronizar tudo é barato (só `.set("order", n)` pontual por Y.Map já
 * existente) e muito mais simples/robusto do que replicar caso a caso quais
 * índices mudaram.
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
  // `updateSection` também é usado pelas actions de scoring (`scoring.slice.ts`)
  // pra sobrescrever `content` inteiro (pesos/rubricas recalculados em lote nas
  // questões da seção) — `syncSectionFields` ignora a chave `content` (ela vive
  // num Y.Map aninhado, não é um campo flat da seção), então sem isso essas
  // mudanças nunca chegavam no Y.Doc: a próxima `sectionsMap.observeDeep`
  // (inclusive a da própria transação, ao tocar os demais campos da seção)
  // resincronizava o Zustand a partir do Y.Doc ainda desatualizado e zerava o
  // scoring que acabara de ser aplicado localmente.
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
 * Helpers diretos para o punhado de actions de paste/clipboard
 * (`edit.actions.ts`) que não passam por `recordHistory` — usam
 * `setSections()`/`recordState()` direto. Ver chamadas em `pasteSections`,
 * `pasteContents`, `pasteAfterItem`, `pasteBeforeItem`,
 * `removeClipboardSourceItems`.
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
 * Sincroniza peso de seção + pesos/rubricas de questão de um conjunto de
 * seções já atualizado no Zustand — usado pelas actions de scoring em lote
 * (`setSectionWeight`, `enableSectionWeight`, `disableSectionWeight`,
 * `distributeWeightsEquallyBetweenSections`, `normalizeSectionWeights` em
 * `scoring.slice.ts`), que preferem `setSections()` (setter puro, sem sync
 * automático — mesmo padrão de `edit.actions.ts` acima) a `updateSection()`
 * porque redistribuem peso entre várias seções de uma vez.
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
