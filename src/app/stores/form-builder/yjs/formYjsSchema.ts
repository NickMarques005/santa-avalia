import * as Y from "yjs";
import type { FormSection } from "@/features/form/types/form.types";
import type { FormContent } from "@/features/form/types/form-content.types";

/**
 * Estrutura do formulário dentro do Y.Doc — ver
 * `progress/rdns/RDN - Form Builder Completo.md` §1/§5 e
 * `progress/rdns/RDN_-_COLABORACAO_TEMPO_REAL_FORM_BUILDER.md`.
 *
 * Seções e conteúdo são `Y.Map<id, Y.Map<campos>>` (não `Y.Array`).
 * `Y.Array.delete()` tombstona o item — não é possível reinserir a mesma
 * instância em outra posição, então "mover" num Y.Array exige recriar o
 * item, destruindo a identidade CRDT dele bem no meio de uma reordenação
 * (justo a operação mais comum no builder, via dnd-kit). Como o modelo já
 * tem `order: number` explícito por seção/conteúdo (não posição implícita
 * de array), reordenar vira um `.set("order", n)` pontual num Y.Map já
 * existente — 100% granular, sem recriar nada. Leitura ordena por `order`.
 *
 * `weight` (SectionWeight) entra no Y.Doc como campo normal da seção —
 * scoring por seção/questão é parte da estrutura colaborativa (mesmo
 * tratamento de `content`, ver `yjsSync.middleware.ts`), não do domínio
 * REST-only. Só o `FormScoringConfig` global (escala, autoDistribute —
 * `scoring.slice.ts`) e Settings/Theme continuam fora do Y.Doc, via REST.
 */

export const FORM_YDOC_SECTIONS_KEY = "sections";
const CONTENT_KEY = "content";
const OMITTED_SECTION_KEYS = new Set(["content"]);

export type SectionYMap = Y.Map<unknown>;
export type ContentYMap = Y.Map<unknown>;

export function createContentYMap(content: FormContent): ContentYMap {
  const map = new Y.Map<unknown>();
  for (const [key, value] of Object.entries(content)) {
    map.set(key, value ?? null);
  }
  return map;
}

export function contentYMapToContent(map: ContentYMap): FormContent {
  const obj: Record<string, unknown> = {};
  map.forEach((value, key) => {
    if (value !== null) obj[key] = value;
  });
  return obj as unknown as FormContent;
}

export function createSectionYMap(section: FormSection): SectionYMap {
  const map = new Y.Map<unknown>();
  for (const [key, value] of Object.entries(section)) {
    if (OMITTED_SECTION_KEYS.has(key)) continue;
    map.set(key, value ?? null);
  }

  const contentMap = new Y.Map<ContentYMap>();
  for (const content of section.content) {
    contentMap.set(content.id, createContentYMap(content));
  }
  map.set(CONTENT_KEY, contentMap);

  return map;
}

export function sectionYMapToSection(map: SectionYMap): FormSection {
  const obj: Record<string, unknown> = {};
  map.forEach((value, key) => {
    if (key === CONTENT_KEY || value === null) return;
    obj[key] = value;
  });

  const contentMap = map.get(CONTENT_KEY) as Y.Map<ContentYMap> | undefined;
  const content = contentMap
    ? Array.from(contentMap.values()).map(contentYMapToContent)
    : [];
  content.sort((a, b) => a.order - b.order);

  return { ...(obj as unknown as FormSection), content };
}

export function getSectionsYMap(doc: Y.Doc): Y.Map<SectionYMap> {
  return doc.getMap<SectionYMap>(FORM_YDOC_SECTIONS_KEY);
}

export function getSectionContentYMap(sectionMap: SectionYMap): Y.Map<ContentYMap> {
  return sectionMap.get(CONTENT_KEY) as Y.Map<ContentYMap>;
}

/**
 * Substitui o conteúdo inteiro do Y.Doc pelo snapshot local — usado só na
 * conexão inicial, quando o formulário acabou de ser criado e o Y.Doc do
 * servidor ainda está vazio (ver `formYjsConnection.ts`). Nunca chamado a
 * partir de uma action estrutural do Zustand (isso quebraria convergência —
 * ver `yjsSync.middleware.ts`).
 */
export function hydrateSectionsYMap(doc: Y.Doc, sections: FormSection[]): void {
  const sectionsMap = getSectionsYMap(doc);
  doc.transact(() => {
    Array.from(sectionsMap.keys()).forEach((key) => sectionsMap.delete(key));
    for (const section of sections) {
      sectionsMap.set(section.id, createSectionYMap(section));
    }
  }, "hydrate");
}

export function readSectionsFromYMap(doc: Y.Doc): FormSection[] {
  const sectionsMap = getSectionsYMap(doc);
  const sections = Array.from(sectionsMap.values()).map(sectionYMapToSection);
  sections.sort((a, b) => a.order - b.order);
  return sections;
}
