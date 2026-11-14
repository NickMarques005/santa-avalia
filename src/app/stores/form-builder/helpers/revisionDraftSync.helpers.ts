import type { FormSettings } from "@/features/form/types/form-settings.types";
import type { FormScoringConfig } from "@/features/form/types/form-scoring.types";

/**
 * Pontuação/configurações do RASCUNHO da revisão ficam fora do Y.Doc: vão por PATCH …/revision. Para várias pessoas
 * editarem a mesma revisão sem desfazer umas às outras, o PATCH leva só os campos (folhas) que mudaram desde o último
 * estado confirmado pelo servidor — o back grava cada um num `$set` próprio — e o que chega de outra pessoa (socket
 * `form_revision_draft_updated`) é aplicado sem pisar no que ainda não foi salvo aqui.
 *
 * Profundidade das folhas = a do back (`updateFormRevisionDraftService`): settings 2 (grupo → campo), scoring 1.
 */
export interface RevisionDraftValues {
  settings: FormSettings;
  scoring: FormScoringConfig;
}

export interface RevisionDraftPatch {
  settings?: Partial<FormSettings>;
  scoring?: Partial<FormScoringConfig>;
}

const SETTINGS_DEPTH = 2;
const SCORING_DEPTH = 1;

type Obj = Record<string, unknown>;

/** Último estado do rascunho que o servidor tem (no que este cliente sabe); null = sem revisão aberta. */
let lastSynced: RevisionDraftValues | null = null;

const isObj = (value: unknown): value is Obj => !!value && typeof value === "object" && !Array.isArray(value);
const same = (a: unknown, b: unknown) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
const clone = <T,>(value: T): T => (value === undefined ? value : JSON.parse(JSON.stringify(value)));

const leafPaths = (value: unknown, depth: number, prefix: string[] = []): string[][] =>
  isObj(value)
    ? Object.entries(value).flatMap(([key, child]) =>
        depth > 1 && isObj(child) ? leafPaths(child, depth - 1, [...prefix, key]) : [[...prefix, key]],
      )
    : [];

const valueAt = (value: unknown, path: string[]) =>
  path.reduce<unknown>((node, key) => (isObj(node) ? node[key] : undefined), value);

const setAt = (target: Obj, path: string[], value: unknown) => {
  let node = target;
  path.slice(0, -1).forEach((key) => {
    if (!isObj(node[key])) node[key] = {};
    node = node[key] as Obj;
  });
  node[path[path.length - 1]] = clone(value);
};

/** Folhas de `current` diferentes de `base`, como objeto parcial — ou null se nada mudou. */
const changedLeaves = (current: unknown, base: unknown, depth: number): Obj | null => {
  const patch: Obj = {};
  let changed = false;
  for (const path of leafPaths(current, depth)) {
    const value = valueAt(current, path);
    if (same(value, valueAt(base, path))) continue;
    setAt(patch, path, value);
    changed = true;
  }
  return changed ? patch : null;
};

/** Aplica as folhas de `patch` sobre uma cópia de `base`. */
const applyLeaves = (base: unknown, patch: unknown, depth: number): Obj => {
  const next = isObj(base) ? clone(base) : {};
  for (const path of leafPaths(patch, depth)) setAt(next, path, valueAt(patch, path));
  return next;
};

export function markRevisionDraftSynced(values: RevisionDraftValues | null): void {
  lastSynced = values ? clone(values) : null;
}

/** O que o próximo PATCH …/revision deve levar — null quando não há nada novo (ou não há revisão aberta). */
export function buildRevisionDraftPatch(current: RevisionDraftValues): RevisionDraftPatch | null {
  if (!lastSynced) return null;
  const settings = changedLeaves(current.settings, lastSynced.settings, SETTINGS_DEPTH);
  const scoring = changedLeaves(current.scoring, lastSynced.scoring, SCORING_DEPTH);
  if (!settings && !scoring) return null;
  return {
    ...(settings ? { settings: settings as Partial<FormSettings> } : {}),
    ...(scoring ? { scoring: scoring as Partial<FormScoringConfig> } : {}),
  };
}

/**
 * PATCH confirmado: o servidor passou a ter exatamente estes campos. Não troca o `lastSynced` pela resposta inteira —
 * ela pode trazer mudanças de outra pessoa que ainda não chegaram aqui, e marcá-las como "sincronizadas" faria o
 * próximo PATCH devolver o valor velho local por cima delas.
 */
export function markRevisionDraftPatchSaved(patch: RevisionDraftPatch): void {
  if (!lastSynced) return;
  lastSynced = {
    settings: applyLeaves(lastSynced.settings, patch.settings, SETTINGS_DEPTH) as unknown as FormSettings,
    scoring: applyLeaves(lastSynced.scoring, patch.scoring, SCORING_DEPTH) as unknown as FormScoringConfig,
  };
}

/**
 * Rascunho que outra pessoa alterou: fica o valor do servidor, exceto nos campos que este cliente mudou e ainda não
 * salvou (esses seguem no próximo PATCH). Atualiza o `lastSynced` para o remoto.
 */
export function mergeRemoteRevisionDraft(local: RevisionDraftValues, remote: RevisionDraftValues): RevisionDraftValues {
  const base = lastSynced;
  const localDirty = (value: unknown, synced: unknown, depth: number) => (base ? changedLeaves(value, synced, depth) : null);
  const merged: RevisionDraftValues = {
    settings: applyLeaves(remote.settings, localDirty(local.settings, base?.settings, SETTINGS_DEPTH), SETTINGS_DEPTH) as unknown as FormSettings,
    scoring: applyLeaves(remote.scoring, localDirty(local.scoring, base?.scoring, SCORING_DEPTH), SCORING_DEPTH) as unknown as FormScoringConfig,
  };
  markRevisionDraftSynced(remote);
  return merged;
}
