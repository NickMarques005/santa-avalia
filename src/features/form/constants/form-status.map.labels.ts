import { FormStatus } from "@/features/form/types/form.types";

export const formStatusLabelMap: Record<FormStatus, string> = {
  draft: "Rascunho",
  published: "Publicado",
  archived: "Arquivado",
  closed: "Encerrado",
};