// Dados fictícios das ilustrações da seção de Formulários (decorativas)

export type BuilderTabId = "form" | "templates" | "recent";

// Moldura do builder, comum às 4 abas
export const BUILDER_FRAME_MOCK = {
  title: "Avaliação · Feira de Ciências",
  publish: "Publicar",
  tabs: [
    { id: "form", label: "Formulário" },
    { id: "templates", label: "Templates" },
    { id: "recent", label: "Recentes" },
  ] satisfies { id: BuilderTabId; label: string }[],
};

export type BuilderQuestionMock =
  | { name: string; selected: boolean; kind: "scale"; min: number; max: number }
  | { name: string; selected: boolean; kind: "rubric"; levels: string[] }
  | { name: string; selected: boolean; kind: "text"; placeholder: string };

export interface ContextMenuItemMock {
  id: "duplicate" | "copy" | "cut" | "delete";
  label: string;
  shortcut: string;
}

// Questões da aba Formulário do builder (fundo das cenas Edição e Pesos)
export const BUILDER_QUESTIONS_MOCK = [
  { name: "Metodologia", selected: true, kind: "scale", min: 0, max: 10 },
  { name: "Inovação", selected: true, kind: "rubric", levels: ["Insuficiente", "Bom", "Excelente"] },
  { name: "Apresentação", selected: false, kind: "scale", min: 0, max: 10 },
] satisfies BuilderQuestionMock[];

// Edição: o menu de contexto da seleção e o atalho Ctrl + D
export const EDITING_MOCK = {
  menu: [
    { id: "duplicate", label: "Duplicar (2)", shortcut: "Ctrl D" },
    { id: "copy", label: "Copiar (2)", shortcut: "Ctrl C" },
    { id: "cut", label: "Recortar (2)", shortcut: "Ctrl X" },
    { id: "delete", label: "Deletar 2 itens", shortcut: "Del" },
  ] satisfies ContextMenuItemMock[],
  shortcut: { keys: ["Ctrl", "D"], label: "Duplicar" },
};

// Pesos: painel "Critérios e Pesos" sobre o builder e a rubrica de Inovação.
// Os sliders partem da divisão igual (33,3%) e vão até o peso de cada critério
export const SCORING_MOCK = {
  title: "Critérios e Pesos",
  maxGrade: "Nota máxima: 10",
  total: "100%",
  criteria: [
    { name: "Metodologia", weight: 40, points: "4,0 pts" },
    { name: "Inovação", weight: 35, points: "3,5 pts" },
    { name: "Apresentação", weight: 25, points: "2,5 pts" },
  ],
  autoDistribute: "Distribuir pesos automaticamente",
  // Nota calculada em décimos (86 = 8,6), contada no CSS
  result: { label: "Nota calculada", tenths: 86, max: "10" },
  rubric: {
    title: "Rubrica · Inovação",
    levels: [
      { name: "Insuficiente", range: "0 – 4", active: false },
      { name: "Bom", range: "5 – 7", active: false },
      { name: "Excelente", range: "8 – 10", active: true },
    ],
  },
};

// Colaboração: quem está no form agora, o chip arrastado pelo Marcos, a Ana
// digitando em Inovação e o aviso de salvamento
export const COLLABORATION_MOCK = {
  editors: [
    { name: "Rafael Costa", color: "#c8193c" },
    { name: "Ana Lima", color: "#f59e0b" },
    { name: "Marcos Souza", color: "#8b3fd9" },
  ],
  editingNow: "3 editando",
  section: { title: "Avaliação · Feira de Ciências", label: "Seção 1 de 2" },
  dropzone: "Solte para adicionar aqui",
  dragged: { label: "Texto curto", by: "Marcos" },
  // A questão que entra no lugar da área de soltar
  dropped: { name: "Texto curto", selected: false, kind: "text", placeholder: "Resposta curta" } satisfies BuilderQuestionMock,
  toast: { by: "Marcos Souza", message: "Marcos adicionou uma questão", status: "Salvo", time: "agora" },
};

export interface TemplateCardMock {
  name: string;
  meta: string;
  selected?: boolean;
}

// Templates: a grade da aba Templates e o popover do card selecionado
export const TEMPLATES_MOCK = {
  title: "Templates",
  importLabel: "Importar do Google Forms",
  search: "Buscar templates",
  badge: "Template",
  cards: [
    { name: "Banca de TCC", meta: "4 seções · 12 perguntas" },
    { name: "Feira de Ciências", meta: "4 seções · 12 perguntas", selected: true },
    { name: "Apresentação oral", meta: "4 seções · 12 perguntas" },
    { name: "Relatório científico", meta: "4 seções · 12 perguntas" },
    { name: "Hackathon", meta: "4 seções · 12 perguntas" },
    { name: "Pitch de projeto", meta: "4 seções · 12 perguntas" },
  ] satisfies TemplateCardMock[],
  menu: { add: "Adicionar ao formulário", replace: "Substituir conteúdo", meta: "4 seções · 12 perguntas · pesos incluídos" },
};
