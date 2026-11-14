// Motivos de bloqueio de formulário/projeto quando há projeto PUBLICADO no meio. Espelham as travas do
// backend (formAssignment.service / form.services / project.service) — o backend é a fonte de verdade;
// aqui só desabilitamos a ação e explicamos o porquê antes de o usuário tentar.
//
// Regra: publicado = congelado. Para mexer, despublique. A cadeia é
//   editar/excluir/arquivar form  → o form não pode estar ligado a projeto publicado
//   despublicar projeto           → sem avaliação iniciada (senão, override de emergência)
// Evento em andamento: nada publicado é despublicado (PLANO_TRAVAS_RECURSOS_EVENTO) — o form muda pela revisão e o
// projeto só sai pela retirada de emergência (organizador). Criar/vincular/publicar seguem livres.

/** Evento em andamento — despublicar trava (o backend responde `EVENT_STARTED`). */
export const isEventLiveStatus = (status: string | null | undefined): boolean => status === "in_progress";

export const LIVE_PROJECT_UNPUBLISH_REASON =
  "O evento está em andamento: projetos publicados não podem ser despublicados. Para tirar o projeto do evento, use “Retirar do evento” (organizador).";
export const LIVE_FORM_UNPUBLISH_REASON =
  "O evento está em andamento: formulários publicados não podem ser despublicados. Para alterar perguntas ou pontuação, abra uma revisão.";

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
export function getFormLockReason(
  form: FormLockSource,
  action: FormLockAction,
  eventStatus?: string | null,
): string | undefined {
  if (action === "unpublish" && isEventLiveStatus(eventStatus)) return LIVE_FORM_UNPUBLISH_REASON;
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
export function getFormLockSummary(
  form: FormLockSource & { status?: string },
  eventStatus?: string | null,
): string | undefined {
  if (form.status === "published" && isEventLiveStatus(eventStatus)) {
    return "O evento está em andamento: o formulário não pode ser despublicado. Para alterar perguntas ou pontuação, abra uma revisão — as avaliações já enviadas são renotadas ao publicá-la.";
  }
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
export function getProjectLockSummary(project: ProjectLockSource, eventStatus?: string | null): string | undefined {
  if (!project.isPublished) return undefined;
  if (isEventLiveStatus(eventStatus)) {
    return "O evento está em andamento: o projeto não pode ser despublicado, arquivado nem excluído, e os vínculos de formulário ficam travados (horário, avaliadores e modo seguem editáveis no vínculo). Para tirá-lo do evento, use “Retirar do evento” (organizador): as avaliações enviadas continuam contando e as em andamento ficam bloqueadas.";
  }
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
