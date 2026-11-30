import { DisciplineDraft } from "@/features/disciplines/constants/disciplineDraftSchema";

export interface EditDisciplinePanelSidebarProps {
  open: boolean;
  onClose: () => void;
  // rascunho sendo configurado no momento — null enquanto nenhum está
  // selecionado (o painel ainda pode estar fechando, ver `open`)
  draft: DisciplineDraft | null;
  // só chamado quando o usuário confirma em "Concluído" — fechar de
  // qualquer outra forma (X, backdrop, ESC) descarta as edições locais
  onCommit: (id: string, values: DisciplineDraft) => void;
}
