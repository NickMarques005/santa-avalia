import MainPaths from "@/shared/constants/paths/mainPaths";

export type LegalDocumentKey = "terms" | "privacy" | "cookies";

export interface LegalDocumentMeta {
  key: LegalDocumentKey;
  title: string;
  path: string;
  /** Mudou o texto? Suba a versão aqui e em backend `users/constants/legalVersions.ts` (Termos/Privacidade). */
  version: string;
  /** ISO yyyy-mm-dd — início de vigência desta versão. */
  effectiveDate: string;
}

export const LEGAL_DOCUMENTS: Record<LegalDocumentKey, LegalDocumentMeta> = {
  terms: {
    key: "terms",
    title: "Termos de Uso",
    path: MainPaths.TERMS,
    version: "1.0",
    effectiveDate: "2026-10-15",
  },
  privacy: {
    key: "privacy",
    title: "Política de Privacidade",
    path: MainPaths.PRIVACY,
    version: "1.0",
    effectiveDate: "2026-10-15",
  },
  cookies: {
    key: "cookies",
    title: "Política de Cookies",
    path: MainPaths.COOKIES,
    version: "1.0",
    effectiveDate: "2026-10-15",
  },
};

/** Valores que entram nos textos (`{{chave}}` nos .md). Trocar aqui atualiza os três documentos. */
export const LEGAL_PLACEHOLDERS = {
  controller: "Unisanta",
  contactEmail: "santaavalia.app@gmail.com",
  forum: "[FORO — a definir]",
  domain: "[DOMÍNIO — a definir]",
} as const;

/** Enquanto os textos não passarem por revisão jurídica, as páginas exibem o aviso de versão preliminar. */
export const LEGAL_IS_DRAFT = true;

export const formatLegalDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
