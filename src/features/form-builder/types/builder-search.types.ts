export type SearchBuilderItemType = "section" | "question" | "title-description" | "image" | "video";

export interface BuilderSearchResultItem {
  id: string;
  type: SearchBuilderItemType;
  sectionId: string | null;
  name: string; // Título da seção ou texto da questão/título
  preview?: string; // Preview do conteúdo (opcional)
}