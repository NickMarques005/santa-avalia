import { LuCalendarPlus, LuCircleCheck, LuFileText, LuFolderOpen } from "react-icons/lu";

export const EVENT_STEP_ITEMS = [{
  icon: LuCalendarPlus,
  label: 'Criar Evento',
  description: 'Configure datas, modalidade e regras do evento acadêmico'
}, {
  icon: LuFolderOpen,
  label: 'Cadastrar Projetos',
  description: 'Adicione os trabalhos e vincule os alunos responsáveis'
}, {
  icon: LuFileText,
  label: 'Definir Formulário',
  description: 'Selecione ou crie o formulário de avaliação com critérios'
}, {
  icon: LuCircleCheck,
  label: 'Avaliar & Consolidar',
  description: 'Colete notas de múltiplos avaliadores e gere relatórios'
}] as const;