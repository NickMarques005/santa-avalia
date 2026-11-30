import { FormStatus } from "@/shared/types/form/form.types";

export const formStatusLabelMap: Record<FormStatus, string> = {
  draft: "Rascunho",
  published: "Publicado",
  archived: "Arquivado",
  closed: "Encerrado",
};