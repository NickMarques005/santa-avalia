import { LEGAL_PLACEHOLDERS, type LegalDocumentKey } from "@/legal/legalDocuments.constants";

const FILES = import.meta.glob("/src/legal/*.md", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;

const FILE_BY_KEY: Record<LegalDocumentKey, string> = {
  terms: "termos-de-uso",
  privacy: "politica-de-privacidade",
  cookies: "politica-de-cookies",
};

/** Markdown do documento com os `{{placeholders}}` preenchidos por LEGAL_PLACEHOLDERS. */
export const getLegalContent = (key: LegalDocumentKey): string =>
  (FILES[`/src/legal/${FILE_BY_KEY[key]}.md`] ?? "").replace(
    /\{\{(\w+)\}\}/g,
    (_, name: string) => LEGAL_PLACEHOLDERS[name as keyof typeof LEGAL_PLACEHOLDERS] ?? "",
  );
