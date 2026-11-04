import type { FormStatus } from "@/features/form/types/form.types";

// Espelha `isFormStructureLocked` do backend (formStructureLock.helper.ts): seções, perguntas e
// pontuação só são editáveis em `draft`. Publicado/arquivado/encerrado ficam congelados — respostas apontam
// para `questionId`/`sectionId` e a nota é calculada do scoring, então mexer depois orfanaria
// respostas ou mudaria notas. O backend também recusa; aqui só evitamos oferecer a edição.
export const isFormStructureLocked = (status?: FormStatus | null): boolean =>
  status === "published" || status === "archived" || status === "closed";
