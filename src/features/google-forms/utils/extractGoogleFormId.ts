// Aceita a URL de edição (`.../forms/d/{id}/edit`), de resposta
// (`.../forms/d/e/{id}/viewform`) ou o ID puro colado.
const FORM_URL_ID_REGEX = /\/forms\/d\/(?:e\/)?([a-zA-Z0-9_-]+)/;
const RAW_ID_REGEX = /^[a-zA-Z0-9_-]{15,}$/;

export function extractGoogleFormId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const match = trimmed.match(FORM_URL_ID_REGEX);
  if (match) return match[1];

  if (RAW_ID_REGEX.test(trimmed)) return trimmed;

  return null;
}
