// Espelha o shape de academicResponsibleSchema (disciplineDraftSchema.ts) —
// precisa dos campos todos (não só `name`) pra dar pra comparar o rascunho
// contra templateSnapshot e saber se ainda é idêntico ao template.
interface DisciplineDraftResponsibleLike {
  id?: string | null;
  name: string;
  avatarUrl?: string | null;
  username?: string | null;
}

export interface DisciplineDraftLike {
  id: string;
  name: string;
  description?: string;
  academicResponsibles?: DisciplineDraftResponsibleLike[];
  // backend persiste avatarUrl como `default: null`.
  avatarUrl?: string | null;
  image?: { url: string; imageId: string | null } | null;
  // presente quando o rascunho foi iniciado a partir de um template
  templateId?: string;
  // valores originais do template no momento em que foi selecionado — se
  // ausente (ou se os valores atuais divergem dele), o card não mostra o
  // badge de cubo: o rascunho deixou de "ser" o template.
  templateSnapshot?: {
    name: string;
    description?: string;
    avatarUrl?: string | null;
    academicResponsibles: DisciplineDraftResponsibleLike[];
  };
}

export interface DisciplineManagementRemovableCardProps {
  discipline: DisciplineDraftLike;
  // é a disciplina sendo configurada no momento (mestre-detalhe)
  selected?: boolean;
  // nome vazio/inválido — impede o submit
  invalid?: boolean;
  onSelect?: (discipline: DisciplineDraftLike) => void;
  onRemove?: (discipline: DisciplineDraftLike) => void;
  className?: string;
}
