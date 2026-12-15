import type { FormHeader } from "@/shared/types/form/form.types";
import type { FormThemeConfig } from "@/shared/types/form/form-theme.types";
import type { FormSettings } from "@/shared/types/form/form-settings.types";
import type { FormScoringConfig } from "@/shared/types/form/form-scoring.types";
import type { FormBuilderStore } from "../types";
import { applyLeaves, changedLeaves, clone, leafPaths, same, type Obj } from "./leafDiff.helpers";

/**
 * Campos do form que ficam fora do Y.Doc e salvam pelo PATCH do form (título, descrição, cabeçalho, tema,
 * configurações, pontuação). Regra de colaboração: o PATCH leva só as folhas que mudaram desde o último estado
 * confirmado pelo servidor, então quem edita um campo nunca desfaz o campo que outra pessoa editou. No MESMO campo,
 * vale o último a salvar. O que chega de outra pessoa (socket `form_updated`) é aplicado sem pisar no que ainda não
 * foi salvo aqui. Mesmo mecanismo do rascunho da revisão (revisionDraftSync).
 */
export interface FormMetaValues {
  title: string;
  description?: string;
  header?: FormHeader;
  theme: FormThemeConfig;
  settings: FormSettings;
  scoring: FormScoringConfig;
}

export type FormMetaKey = keyof FormMetaValues;
export type FormMetaPatch = { [K in FormMetaKey]?: K extends "title" | "description" ? string : Obj };

// Profundidade das folhas = a do back (`updateFormService`): título e descrição são a própria folha; cabeçalho, tema
// e pontuação 1; configurações 2 (grupo → campo).
const DEPTHS: Record<FormMetaKey, number> = { title: 0, description: 0, header: 1, theme: 1, scoring: 1, settings: 2 };
export const FORM_META_KEYS = Object.keys(DEPTHS) as FormMetaKey[];

// O back resolve o storage pelo par url + id, então imagem do cabeçalho vai sempre com os dois.
const HEADER_IMAGES = [
  ["bannerUrl", "bannerImageId"],
  ["imageReferenceUrl", "imageReferenceImageId"],
] as const;

/** Último estado que o servidor tem (no que este cliente sabe); null = form não carregado. */
let lastSynced: Partial<FormMetaValues> | null = null;

export const readFormMeta = (state: FormBuilderStore): FormMetaValues => ({
  title: state.formData?.title ?? "",
  description: state.formData?.description,
  header: state.formData?.header,
  theme: state.theme,
  settings: state.settings.settings,
  scoring: state.scoring.config,
});

/**
 * O que mudou em `key` de `base` para `current`: o valor (título/descrição) ou as folhas — `undefined` se nada.
 * Folha apagada vai como `null` (o JSON descarta `undefined`), menos nas configurações, que o back normaliza.
 */
const changedPart = (key: FormMetaKey, current: unknown, base: unknown): unknown => {
  if (DEPTHS[key] === 0) return same(current, base) ? undefined : (current ?? "");
  return changedLeaves(current, base, DEPTHS[key], key === "settings" ? undefined : null) ?? undefined;
};

export function markFormMetaSynced(values: FormMetaValues | null): void {
  lastSynced = values ? clone(values) : null;
}

/** O servidor confirmou estes valores (ex.: cabeçalho devolvido com os ids definitivos das imagens). */
export function rebaseFormMeta(values: Partial<FormMetaValues>): void {
  if (lastSynced) lastSynced = { ...lastSynced, ...clone(values) };
}

/** O que o próximo PATCH deve levar das `keys` — null quando nada mudou. Sem base ainda, leva tudo. */
export function buildFormMetaPatch(current: FormMetaValues, keys: FormMetaKey[] = FORM_META_KEYS): FormMetaPatch | null {
  const patch: Obj = {};
  for (const key of keys) {
    const part = lastSynced ? changedPart(key, current[key], lastSynced[key]) : current[key];
    if (part !== undefined) patch[key] = part;
  }

  const header = patch.header as Obj | undefined;
  if (header) {
    for (const pair of HEADER_IMAGES) {
      if (!pair.some((field) => field in header)) continue;
      for (const field of pair) header[field] = current.header?.[field] ?? null;
    }
  }
  return Object.keys(patch).length ? (patch as FormMetaPatch) : null;
}

/**
 * PATCH confirmado: o servidor passou a ter exatamente estes campos. Não troca a base pela resposta inteira — ela
 * pode trazer mudanças de outra pessoa que ainda não chegaram aqui, e marcá-las como sincronizadas faria o próximo
 * PATCH devolver o valor velho local por cima delas.
 */
export function markFormMetaPatchSaved(patch: FormMetaPatch): void {
  if (!lastSynced) return;
  const next: Obj = { ...lastSynced };
  for (const key of Object.keys(patch) as FormMetaKey[]) {
    next[key] = DEPTHS[key] === 0 ? patch[key] : applyLeaves(lastSynced[key], patch[key], DEPTHS[key]);
  }
  lastSynced = next as Partial<FormMetaValues>;
}

export interface RemoteFormMetaMerge {
  /** Valores a gravar no store (só dos campos que mudaram no servidor). */
  merged: Partial<FormMetaValues>;
  /** Campos que outra pessoa mudou. */
  changed: FormMetaKey[];
  /** Campos em que a mesma folha também foi mudada aqui e ainda não salva: a daqui vai por cima no próximo save. */
  conflicts: FormMetaKey[];
}

const pathsOf = (key: FormMetaKey, part: unknown) =>
  DEPTHS[key] === 0 ? [""] : leafPaths(part, DEPTHS[key]).map((path) => path.join("."));

/**
 * Outra pessoa salvou: fica o valor do servidor, exceto nas folhas que este cliente mudou e ainda não salvou (essas
 * seguem no próximo PATCH). A base passa a ser o remoto.
 */
export function mergeRemoteFormMeta(
  local: FormMetaValues,
  remote: FormMetaValues,
  keys: FormMetaKey[] = FORM_META_KEYS,
): RemoteFormMetaMerge {
  const result: RemoteFormMetaMerge = { merged: {}, changed: [], conflicts: [] };
  const base = lastSynced ?? {};
  const next: Obj = { ...base };

  for (const key of keys) {
    const remoteChange = changedPart(key, remote[key], base[key]);
    next[key] = clone(remote[key]);
    if (remoteChange === undefined) continue;

    // Sem `null` aqui: o que é local fica como está no store
    const localDirty =
      DEPTHS[key] === 0
        ? same(local[key], base[key]) ? undefined : local[key]
        : (changedLeaves(local[key], base[key], DEPTHS[key]) ?? undefined);

    result.changed.push(key);
    if (localDirty !== undefined) {
      const remotePaths = new Set(pathsOf(key, remoteChange));
      if (pathsOf(key, localDirty).some((path) => remotePaths.has(path))) result.conflicts.push(key);
    }

    (result.merged as Obj)[key] =
      DEPTHS[key] === 0
        ? (localDirty ?? remote[key])
        : applyLeaves(remote[key], localDirty, DEPTHS[key]);
  }

  lastSynced = next as Partial<FormMetaValues>;
  return result;
}
