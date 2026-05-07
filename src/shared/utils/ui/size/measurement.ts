//Converte um valor que represente pixels para um número. Retorna undefined se não puder interpretar.
export function toPixels(value: string | number | undefined): number | undefined {
  if (value == null) return undefined;

  if (typeof value === "number") return value;

  const match = value.trim().match(/^(\d+)(px)?$/);
  return match ? Number(match[1]) : undefined;
}

/**
 * Calcula uma largura final com base em:
 * - desired: largura ideal (ex: largura do elemento alvo)
 * - min: largura mínima permitida
 * - max: largura máxima permitida
 *
 * Retorna sempre um número em pixels.
 */
export function clampWidth(options: {
  desired?: number | string;
  min?: number | string;
  max?: number | string;
}): number | undefined {
  const desiredPx = toPixels(options.desired);
  const minPx = toPixels(options.min);
  const maxPx = toPixels(options.max);

  let width = desiredPx ?? minPx ?? maxPx ?? 0;

  if (minPx !== undefined) width = Math.max(width, minPx);
  if (maxPx !== undefined) width = Math.min(width, maxPx);

  return width;
}