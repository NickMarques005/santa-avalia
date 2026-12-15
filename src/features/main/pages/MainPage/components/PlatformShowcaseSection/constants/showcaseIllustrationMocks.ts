// Dados fictícios das ilustrações do Showcase (só visual, nada vem da API)

export interface CriterionMock {
  name: string;
  weight: number;
  // Escala: slider com nota; Rubrica: opções com a marcada
  kind: "slider" | "rubric";
  value?: string;
  fill?: number;
  options?: string[];
  selected?: string;
}

export interface KpiMock {
  label: string;
  value: string;
  delta: string;
  // Desenho da linha do mini gráfico (viewBox 100×50)
  sparkline: string;
  tone: "teal" | "violet";
}

export interface EvaluationCardMock {
  event: string;
  title: string;
  date: string;
  score: string;
  // Fração do anel (0–1)
  progress: number;
}

export interface EvaluatorMock {
  name: string;
  score: string;
  color: string;
}

export interface CalendarEventMock {
  name: string;
  // Dia de início e quantos dias ocupa (barra contínua na semana)
  day: number;
  span?: number;
  // range: barra cinza; highlight: dia destacado com o bloco vermelho; soft: pílula rosa
  kind: "range" | "highlight" | "soft";
}

export interface EventCardMock {
  name: string;
  day: string;
  month: string;
  location: string;
  projects: number;
  // Só o card da frente mostra "Ao vivo"; os de trás, o status
  status?: "live" | "completed";
  evaluators: { name: string; color: string }[];
}

export const EVENTS_MOCK = {
  url: "app.santaavalia.com/eventos",
  title: "Eventos Disponíveis",
  inProgress: 1,
  month: "Novembro 2026",
  weekDays: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
  // Novembro de 2026 começa num domingo: 5 semanas, de 1 a 30
  daysInMonth: 30,
  calendarEvents: [
    { name: "Semana da Engenharia", day: 3, span: 3, kind: "range" },
    { name: "Feira de Ciências 2026", day: 27, kind: "highlight" },
    { name: "Noite da Inovação", day: 30, kind: "soft" },
  ] satisfies CalendarEventMock[],
  // Da frente para trás. Os de trás ficam quase todo cobertos: sem avaliadores
  // e com local curto, para só o fim do título aparecer na fresta (como na referência)
  cards: [
    {
      name: "Feira de Ciências 2026",
      day: "27",
      month: "Nov",
      location: "Pavilhão de Exposições",
      projects: 10,
      status: "live",
      evaluators: [
        { name: "Mariana Lopes", color: "#f2b8c2" },
        { name: "Rafael Costa", color: "#b9c9ef" },
        { name: "Juliana Alves", color: "#f6d2a8" },
        { name: "Diego Santos", color: "#bfe3cf" },
      ],
    },
    {
      name: "Hackathon de Biotech",
      day: "30",
      month: "Out",
      location: "Bloco B",
      projects: 8,
      status: "completed",
      evaluators: [],
    },
    {
      name: "Mostra de Engenharia",
      day: "07",
      month: "Out",
      location: "Auditório",
      projects: 12,
      evaluators: [],
    },
  ] satisfies EventCardMock[],
  live: { done: 18, total: 30 },
};

export interface ProjectCardMock {
  // placeholder: vaga tracejada de "novo projeto"
  cover: "light" | "dark" | "placeholder";
  title?: string;
  team?: string[];
}

export const PROJECTS_MOCK = {
  url: "app.santaavalia.com/projetos",
  title: "Projetos do Evento",
  tabs: ["Visão Geral", "Projetos", "Disciplinas", "Forms"],
  activeTab: "Projetos",
  badges: ["Publicado", "Avaliado"],
  featured: {
    title: "Robô Seguidor de Linha com PID",
    subtitle: "Controle PID ajustado por simulação",
    discipline: "Engenharia de Controle",
    team: ["Laura Martins", "Pedro Henrique", "Gabriel Souza"],
    forms: 2,
    presentation: "27 Nov · 10h",
  },
  // Grade 3×2 da janela, em ordem de leitura. O último fica sob o checklist:
  // sem texto, como na referência
  grid: [
    { cover: "placeholder" },
    {
      cover: "light",
      title: "Energia Renovável",
      team: ["Clara Nunes", "Thiago Ramos", "Isabela Freitas"],
    },
    {
      cover: "dark",
      title: "Reciclagem Inteligente",
      team: ["Bruno Teixeira", "Vitor Almeida", "Renan Prado"],
    },
    {
      cover: "light",
      title: "Robótica Educacional",
      team: ["Sofia Cardoso", "Mateus Lima", "Caio Ferreira"],
    },
    {
      cover: "dark",
      title: "Horta Sustentável",
      team: ["Helena Duarte", "Lucas Pires", "Marina Costa"],
    },
    { cover: "light" },
  ] satisfies ProjectCardMock[],
  checklist: 100,
};

export interface ReportCriterionMock {
  name: string;
  value: string;
  fill: number;
  // O último critério da referência vem no vinho escuro
  tone: "red" | "wine";
}

export interface DistributionBarMock {
  grade: number;
  // Altura relativa à maior barra (0–1)
  height: number;
  tone: "light" | "medium" | "strong";
}

export interface ReportAwardMock {
  name: string;
  icon: "trophy" | "star" | "ribbon";
  project: string;
}

export const REPORTS_MOCK = {
  event: "Feira de Ciências 2026",
  criteria: [
    { name: "Metodologia", value: "8,9", fill: 0.78, tone: "red" },
    { name: "Inovação", value: "8,4", fill: 0.69, tone: "red" },
    { name: "Apresentação", value: "7,8", fill: 0.6, tone: "red" },
    { name: "Relevância", value: "9,1", fill: 0.78, tone: "wine" },
  ] satisfies ReportCriterionMock[],
  distribution: [
    { grade: 5, height: 0.18, tone: "light" },
    { grade: 6, height: 0.47, tone: "light" },
    { grade: 7, height: 0.72, tone: "light" },
    { grade: 8, height: 1, tone: "strong" },
    { grade: 9, height: 0.86, tone: "medium" },
    { grade: 10, height: 0.46, tone: "light" },
  ] satisfies DistributionBarMock[],
  mean: 8.4,
  meanLabel: "8,4",
  // Premiação sem pódio nem posição (o app não ranqueia projetos): cada
  // prêmio com o projeto reconhecido, no modelo da seção de Resultados
  awards: [
    { name: "Destaque em Inovação", icon: "trophy", project: "Robô Seguidor de Linha" },
    { name: "Impacto Social", icon: "star", project: "Reciclagem Inteligente" },
    { name: "Menção honrosa", icon: "ribbon", project: "Energia Renovável" },
  ] satisfies ReportAwardMock[],
  delta: "+0,6",
  exports: ["PDF", "XLSX", "DOCX"] as const,
};

// Cores dos avatares com iniciais, em rodízio
export const AVATAR_COLORS = ["#f2b8c2", "#b9c9ef", "#f6d2a8", "#bfe3cf"];

export const EVALUATIONS_MOCK = {
  url: "app.santaavalia.com/avaliacoes",
  form: {
    project: "Robô Seguidor de Linha",
    criteria: [
      { name: "Metodologia", weight: 3, kind: "slider", value: "9,0", fill: 0.86 },
      {
        name: "Inovação",
        weight: 2,
        kind: "rubric",
        options: ["Insuficiente", "Bom", "Excelente"],
        selected: "Excelente",
      },
      { name: "Apresentação", weight: 1, kind: "slider", value: "8,0", fill: 0.82 },
    ] satisfies CriterionMock[],
    partial: "8,9",
    partialFill: 0.71,
  },
  kpis: [
    {
      label: "Taxa de conclusão",
      value: "77%",
      delta: "+5,2%",
      sparkline: "M0 42 H62 C66 42 66 8 72 6 H100",
      tone: "teal",
    },
    {
      label: "Nota média",
      value: "8,1",
      delta: "+0,1",
      sparkline: "M0 44 C24 44 34 36 52 24 S84 4 100 2",
      tone: "violet",
    },
  ] satisfies KpiMock[],
  cards: [
    {
      event: "Feira de Ciências 2026",
      title: "Energia Renovável",
      date: "12/11/2026",
      score: "9,3",
      progress: 0.93,
    },
    {
      event: "Feira de Ciências 2026",
      title: "Tratamento de Água",
      date: "12/11/2026",
      score: "9,6",
      progress: 0.96,
    },
    {
      event: "Feira de Ciências 2026",
      title: "Robô Seguidor de Linha",
      date: "12/11/2026",
      score: "9,5",
      progress: 0.95,
    },
  ] satisfies EvaluationCardMock[],
  consolidation: {
    evaluators: [
      { name: "Ana Ribeiro", score: "9,0", color: "#f2b8c2" },
      { name: "Lucas Moraes", score: "8,7", color: "#b9c9ef" },
      { name: "Camila Souza", score: "9,2", color: "#f6d2a8" },
    ] satisfies EvaluatorMock[],
    final: "9,0",
  },
};
