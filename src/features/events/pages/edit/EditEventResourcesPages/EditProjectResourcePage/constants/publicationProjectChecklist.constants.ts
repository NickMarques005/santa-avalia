export type PublicationStatusKey = "published" | "draft";

export interface PublicationStatusConfig {
  key: PublicationStatusKey;
  label: string;
  color: string;
}

// Checklist é estritamente sobre isPublished — binário. Avaliação incompleta
// é outro dado (ver stat card "Incompletos", que usa ProjectStatus).
export const PUBLICATION_STATUS_CONFIG: Record<
  PublicationStatusKey,
  PublicationStatusConfig
> = {
  published: { key: "published", label: "Publicados", color: "#22c55e" },
  draft: { key: "draft", label: "Rascunho", color: "#d4d4d8" },
};

// Ordem de exibição na barra segmentada (esquerda -> direita)
export const PUBLICATION_STATUS_ORDER: PublicationStatusKey[] = [
  "published",
  "draft",
];
