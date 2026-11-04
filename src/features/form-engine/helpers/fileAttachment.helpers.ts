/**
 * Espelha as regras do servidor (`evaluationAttachment.helper.ts`) só para avisar ANTES de enviar: quem decide é o
 * backend. Anexos são arquivos de terceiros, então a lista é fixa — imagens JPG/PNG/WebP e PDF — e a configuração do
 * autor (`fileConfig.allowedTypes`) só restringe.
 */
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const ALL_TYPES = [...IMAGE_TYPES, "application/pdf"];

export const MAX_ATTACHMENT_MB = 10;
export const MAX_ATTACHMENT_FILES = 10;

export const resolveAllowedAttachmentTypes = (declared?: string[]): string[] => {
  const requested = declared && declared.length > 0 ? declared : ["image/*", "application/pdf"];
  const allowed = new Set<string>();
  for (const type of requested) {
    if (type === "image/*") IMAGE_TYPES.forEach((mime) => allowed.add(mime));
    else if (ALL_TYPES.includes(type)) allowed.add(type);
  }
  return [...allowed];
};

export const resolveAttachmentMaxMB = (maxSizeMB?: number): number =>
  typeof maxSizeMB === "number" && maxSizeMB > 0 ? Math.min(maxSizeMB, MAX_ATTACHMENT_MB) : MAX_ATTACHMENT_MB;

export const resolveAttachmentMaxFiles = (maxFiles?: number): number =>
  typeof maxFiles === "number" && maxFiles >= 1 ? Math.min(Math.floor(maxFiles), MAX_ATTACHMENT_FILES) : 1;

const TYPE_LABELS: Record<string, string> = { "image/jpeg": "JPG", "image/png": "PNG", "image/webp": "WebP", "application/pdf": "PDF" };
export const describeAllowedTypes = (types: string[]): string => types.map((type) => TYPE_LABELS[type]).join(", ");

/** Mensagem de recusa (ou `null`) para o arquivo escolhido, antes de qualquer envio. */
export const getAttachmentRejection = (file: File, allowedTypes: string[], maxMB: number): string | null => {
  if (!allowedTypes.includes(file.type)) return `"${file.name}": tipo não permitido (aceitos: ${describeAllowedTypes(allowedTypes)}).`;
  if (file.size === 0) return `"${file.name}" está vazio.`;
  if (file.size > maxMB * 1024 * 1024) return `"${file.name}" excede ${maxMB} MB.`;
  return null;
};
