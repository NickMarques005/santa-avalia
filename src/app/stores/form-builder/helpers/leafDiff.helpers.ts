/**
 * Diff por folha dos campos do form que ficam fora do Y.Doc (header, tema, pontuação, configurações). O PATCH leva só
 * as folhas que mudaram desde o último estado confirmado pelo servidor, e o back grava cada uma num `$set` próprio:
 * colaboradores editando campos diferentes nunca desfazem uns aos outros. Usado pelo form (formMetaSync) e pelo
 * rascunho da revisão (revisionDraftSync).
 */

export type Obj = Record<string, unknown>;

export const isObj = (value: unknown): value is Obj => !!value && typeof value === "object" && !Array.isArray(value);
export const same = (a: unknown, b: unknown) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
export const clone = <T,>(value: T): T => (value === undefined ? value : JSON.parse(JSON.stringify(value)));

export const leafPaths = (value: unknown, depth: number, prefix: string[] = []): string[][] =>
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

/**
 * Folhas de `current` diferentes de `base`, como objeto parcial — ou null se nada mudou. Folha que sumiu (ou ficou
 * `undefined`) entra como `removed`: o JSON descarta `undefined`, então quem precisa apagar no servidor passa `null`.
 */
export const changedLeaves = (current: unknown, base: unknown, depth: number, removed: unknown = undefined): Obj | null => {
  const patch: Obj = {};
  let changed = false;
  const paths = new Map(
    [...leafPaths(base, depth), ...leafPaths(current, depth)].map((path) => [path.join("\u0000"), path]),
  );
  for (const path of paths.values()) {
    const value = valueAt(current, path);
    if (same(value, valueAt(base, path))) continue;
    setAt(patch, path, value === undefined ? removed : value);
    changed = true;
  }
  return changed ? patch : null;
};

/** Aplica as folhas de `patch` sobre uma cópia de `base`. */
export const applyLeaves = (base: unknown, patch: unknown, depth: number): Obj => {
  const next = isObj(base) ? clone(base) : {};
  for (const path of leafPaths(patch, depth)) setAt(next, path, valueAt(patch, path));
  return next;
};
