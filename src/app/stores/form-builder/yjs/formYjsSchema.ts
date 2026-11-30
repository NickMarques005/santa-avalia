import * as Y from "yjs";
import type { FormSection } from "@/shared/types/form/form.types";
import type { FormContent } from "@/shared/types/form/form-content.types";

/**
 * Estrutura do formulário dentro do Y.Doc.
 *
 * Seções e conteúdo são `Y.Map<id, Y.Map<campos>>`, não `Y.Array`: no Y.Array mover exige apagar e recriar o
 * item, perdendo a identidade CRDT justo na operação mais comum do builder. Como cada item já tem `order`
 * explícito, reordenar é um `.set("order", n)` no Y.Map existente, e a leitura ordena por `order`.
 *
 * `weight` (SectionWeight) é campo normal da seção: scoring por seção/questão faz parte da estrutura
 * colaborativa. Só `FormScoringConfig` global (`scoring.slice.ts`), Settings e Theme ficam fora, via REST.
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
 * Substitui o conteúdo do Y.Doc pelo snapshot local. Só na conexão inicial, com o form recém-criado e o doc do
 * servidor vazio (`formYjsConnection.ts`). Nunca a partir de action estrutural, o que quebraria a convergência.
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
