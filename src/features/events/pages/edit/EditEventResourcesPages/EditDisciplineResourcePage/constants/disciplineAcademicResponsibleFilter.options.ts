export type DisciplineAcademicResponsibleFilterValue = "all" | "missing";

// Não é exposto como SelectDropdown no toolbar — só ativado
// programaticamente (botão "Ver todos" de DisciplineWithoutResponsibleSectionCard)
// e mostrado como BasePillCard removível em EventDisciplineControls.
export const DISCIPLINE_ACADEMIC_RESPONSIBLE_FILTER_LABEL: Record<
  DisciplineAcademicResponsibleFilterValue,
  string
> = {
  all: "Todos",
  missing: "Sem responsável acadêmico",
};
