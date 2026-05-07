import { FormStatus } from "@/shared/types/features/form/form.types";

export const formStatusLabelMap: Record<FormStatus, string> = {
  draft: "Rascunho",
  published: "Publicado",
  archived: "Arquivado",
};