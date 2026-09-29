export type ProjectPublishFilterValue = "all" | "published" | "draft";

export const projectPublishFilterOptions: {
  value: ProjectPublishFilterValue;
  label: string;
}[] = [
  { value: "all", label: "Publicação: todos" },
  { value: "published", label: "Publicado" },
  { value: "draft", label: "Rascunho" },
];
