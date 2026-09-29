import { FormQuestionType } from "@/features/form/types/form-question-config.types";

export interface ToolboxTopBarProps {
  onAddField: (fieldType: FormQuestionType) => void;
  // Fecha a barra inteira (botão pequeno dentro dela) - diferente do botão
  // "voltar pra categorias" (clearCategory) que já existe na fields-view.
  onClose?: () => void;
}