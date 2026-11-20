import type { PresentationProject } from "@/features/presentations/types/presentation.types";

/** O projeto já tem a cópia deste form da biblioteca. */
export const isProjectLinkedTo = (project: PresentationProject, formId: string) =>
  !!project.forms?.some((form) => form.originFormId === formId);
