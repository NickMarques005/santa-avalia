// Motivos de bloqueio de formulário/projeto quando há projeto PUBLICADO no meio. Espelham as travas do
// backend (formAssignment.service / form.services / project.service) — o backend é a fonte de verdade;
// aqui só desabilitamos a ação e explicamos o porquê antes de o usuário tentar.
//
// Regra: publicado = congelado. Para mexer, despublique. A cadeia é
//   editar/excluir/arquivar form  → o form não pode estar ligado a projeto publicado
//   despublicar projeto           → sem avaliação iniciada (senão, override de emergência)

export type FormLockAction = "archive" | "delete" | "unpublish";
export type ProjectLockAction = "archive" | "delete";

const FORM_ACTION_VERB: Record<FormLockAction, string> = {
  archive: "arquivar",
  delete: "excluir",
  unpublish: "despublicar",
};

interface FormLockSource {
  projects?: { name: string; isPublished?: boolean }[];
}

export function getPublishedLinkedProjects(form: FormLockSource) {
  return (form.projects ?? []).filter((project) => project.isPublished);
}

/** Motivo de o formulário não poder ser arquivado/excluído/despublicado (undefined = liberado). */
export function getFormLockReason(form: FormLockSource, action: FormLockAction): string | undefined {
  const published = getPublishedLinkedProjects(form);
  if (published.length === 0) return undefined;

  const [first, ...rest] = published;
  const linkedTo =
    rest.length === 0
      ? `ao projeto publicado "${first.name}"`
      : `aos projetos publicados "${first.name}" e mais ${rest.length}`;
  const unpublish = rest.length === 0 ? "o projeto" : "os projetos";

  return `Vinculado ${linkedTo}. Despublique ${unpublish} para ${FORM_ACTION_VERB[action]} o formulário.`;
}

/** Motivo de o formulário não ser selecionável na seleção em lote de arquivar/excluir (a mesma seleção serve aos dois). */
export function getFormSelectionLockReason(form: FormLockSource): string | undefined {
  const published = getPublishedLinkedProjects(form);
  if (published.length === 0) return undefined;

  const [first, ...rest] = published;
  const linkedTo = rest.length === 0 ? `ao projeto publicado "${first.name}"` : `a projetos publicados ("${first.name}" e mais ${rest.length})`;
  return `Vinculado ${linkedTo}: não pode ser arquivado nem excluído. Despublique ${rest.length === 0 ? "o projeto" : "os projetos"} primeiro.`;
}

/** Texto do banner da página de detalhe: por que o formulário está protegido (undefined = sem projeto publicado). */
export function getFormLockSummary(form: FormLockSource): string | undefined {
  const published = getPublishedLinkedProjects(form);
  if (published.length === 0) return undefined;

  const [first, ...rest] = published;
  const linkedTo =
    rest.length === 0
      ? `ao projeto publicado "${first.name}"`
      : `aos projetos publicados "${first.name}" e mais ${rest.length}`;
  const unpublish = rest.length === 0 ? "o projeto" : "os projetos";

  return `Está vinculado ${linkedTo}, então não pode ser despublicado, arquivado nem excluído. Despublique ${unpublish} para liberar essas ações.`;
}

interface ProjectLockSource {
  isPublished: boolean;
  hasStartedEvaluations?: boolean;
}

/** Texto do banner do detalhe do projeto: o que está congelado enquanto publicado (undefined = projeto não publicado). */
export function getProjectLockSummary(project: ProjectLockSource): string | undefined {
  if (!project.isPublished) return undefined;
  const base =
    "Enquanto publicado, o projeto não pode ter vínculos de formulário alterados, nem ser arquivado ou excluído. Nome, descrição, membros e disciplinas continuam editáveis. Despublique para liberar essas ações.";
  return project.hasStartedEvaluations
    ? `${base} Há avaliações iniciadas: despublicar exige o override de emergência e o projeto nunca poderá ser excluído — apenas arquivado.`
    : base;
}

/** Motivo de o projeto não ser selecionável na seleção em lote de arquivar/excluir: publicado bloqueia os dois. */
export function getProjectSelectionLockReason(project: ProjectLockSource): string | undefined {
  return project.isPublished
    ? "Projeto publicado não pode ser arquivado nem excluído. Despublique-o primeiro."
    : undefined;
}

/** Motivo de o projeto não poder ser arquivado/excluído (undefined = liberado). Mesma ordem de checagem do backend. */
export function getProjectLockReason(project: ProjectLockSource, action: ProjectLockAction): string | undefined {
  if (action === "delete" && project.hasStartedEvaluations) {
    return project.isPublished
      ? "Projeto com avaliações iniciadas não pode ser excluído. Para preservá-las, despublique-o (override de emergência) e arquive."
      : "Projeto com avaliações iniciadas não pode ser excluído. Arquive-o para preservá-las.";
  }
  if (project.isPublished) {
    return action === "archive"
      ? "Projeto publicado não pode ser arquivado. Despublique-o primeiro."
      : "Projeto publicado não pode ser excluído. Despublique-o primeiro.";
  }
  return undefined;
}
