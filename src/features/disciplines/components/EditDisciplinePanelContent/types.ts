// Formato mínimo aceito pelo conteúdo — tanto DisciplineDraft (rascunho em
// criação/configuração) quanto EditDisciplineItem (disciplina já persistida)
// satisfazem essa forma estruturalmente.
export interface DisciplineFieldsFormSource {
  id: string;
  // backend persiste avatarUrl como `default: null` — chega null, não só
  // ausente, quando o rascunho vem de um template ou disciplina existente.
  avatarUrl?: string | null;
  image?: { url: string; imageId: string | null } | null;
}

export interface EditDisciplinePanelContentProps {
  discipline: DisciplineFieldsFormSource;
}
