// Dados fictícios das ilustrações do Fluxo (só visual, nada vem da API)

export interface ProjectRowMock {
  name: string;
  team: { name: string; color: string }[];
  // A linha que acabou de entrar (destaque + selo "Novo")
  isNew?: boolean;
}

export const CREATE_PROJECTS_MOCK = {
  title: "Projetos do evento",
  count: 10,
  action: "Novo projeto",
  rows: [
    {
      name: "Robô Seguidor de Linha",
      isNew: true,
      team: [
        { name: "Ana Lima", color: "#c8193c" },
        { name: "João Silva", color: "#c42445" },
        { name: "Maria Torres", color: "#e04a62" },
      ],
    },
    {
      name: "Energia Renovável",
      team: [
        { name: "Bruno Rocha", color: "#d8606f" },
        { name: "Clara Costa", color: "#f0a5b0" },
      ],
    },
    {
      name: "Reciclagem Inteligente",
      team: [
        { name: "Lucas Freitas", color: "#d8606f" },
        { name: "Rafaela Pinto", color: "#f0a5b0" },
      ],
    },
    {
      name: "Horta Sustentável",
      team: [
        { name: "Diego Santos", color: "#d8606f" },
        { name: "Eva Vieira", color: "#f0a5b0" },
      ],
    },
  ] satisfies ProjectRowMock[],
  file: { name: "projetos.csv", rows: 10 },
};

export const BUILD_FORM_MOCK = {
  title: "Feira de Ciências · Avaliação",
  section: "Seção 1 de 2",
  // Critério já no formulário: escala de 0 a 10
  scale: { name: "Metodologia", weight: 3, min: 0, max: 10 },
  dropLabel: "Solte aqui",
  // Critério sendo arrastado para a área de soltar: rubrica
  dragged: { name: "Inovação", weight: 2, options: ["Insuficiente", "Bom", "Excelente"] },
};

export const EVALUATE_MOCK = {
  project: "Robô Seguidor de Linha",
  timer: "03:59",
  prompt: "Avalie a apresentação",
  levels: ["Regular", "Bom", "Ótimo"],
  // Grade de rubrica: um nível marcado por critério
  criteria: [
    { name: "Dicção", selected: "Bom" },
    { name: "Postura", selected: "Ótimo" },
    { name: "Contato visual", selected: "Ótimo" },
  ],
  partial: { label: "8,9", fill: 0.73 },
  final: "9,0",
  // Avaliadores cuja nota a final consolida
  evaluators: [
    { name: "Ana Lima", color: "#c8193c" },
    { name: "João Silva", color: "#d42a4a" },
    { name: "Maria Torres", color: "#ea4a68" },
  ],
};

export const CREATE_EVENT_MOCK = {
  title: "Criar evento",
  tabs: ["Informações", "Projetos", "Membros"],
  activeTab: "Informações",
  name: "Feira de Ciências 2026",
  date: "27/11/2026",
  calendar: {
    month: "Novembro 2026",
    weekDays: ["D", "S", "T", "Q", "Q", "S", "S"],
    // Novembro de 2026 começa num domingo
    firstWeekDay: 0,
    daysInMonth: 30,
    selectedDay: 27,
  },
};
