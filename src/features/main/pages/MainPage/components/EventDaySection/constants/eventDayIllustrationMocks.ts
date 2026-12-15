// Dados fictícios das ilustrações do Dia do evento (só visual, nada vem da API)

export const SESSION_FIRST_MOCK = {
  hours: ["15h", "16h", "17h"],
  now: "Agora",
  current: {
    name: "Sessão 1",
    status: "Ao vivo",
    projects: ["Robô Seguidor de Linha", "Assistente com IA"],
    action: "Avaliar",
  },
  next: {
    name: "Sessão 2",
    status: "Em breve",
    projects: ["Ciência e Tecnologia"],
  },
};

export interface FeedEntryMock {
  evaluator: string;
  avatarColor: string;
  project: string;
  grade: string;
}

export const FEED_MOCK = {
  title: "Atividade ao vivo",
  progress: { done: 7, total: 12, label: "avaliações", status: "ao vivo" },
  // A que acabou de chegar (entra no topo)
  latest: {
    evaluator: "Ana Nunes",
    avatarColor: "#e3224b",
    project: "Robô Seguidor",
    grade: "9,2",
    time: "agora",
  },
  // As anteriores, da mais nova para a mais antiga; a última sai em fade
  previous: [
    { evaluator: "Rafael Farias", avatarColor: "#f8a03b", project: "Mini Usina Solar", grade: "8,6" },
    { evaluator: "Marcos Souza", avatarColor: "#8b47d8", project: "Bioplástico", grade: "9,0" },
    { evaluator: "Ana Nunes", avatarColor: "#e3224b", project: "Horta Hidropônica", grade: "8,8" },
    { evaluator: "Bruno Rocha", avatarColor: "#2f8fd6", project: "Estufa Inteligente", grade: "8,4" },
  ] as FeedEntryMock[],
};

export const TIMER_MOCK = {
  label: "Apresentação oral",
  plannedMinutes: 5,
  // O cronômetro conta de 05:30 até 05:42 (em segundos)
  fromSeconds: 330,
  toSeconds: 342,
  exceeded: "excedido",
  alert: { title: "Tempo excedido", project: "Robô Seguidor de Linha" },
};

export const AUTO_LIFECYCLE_MOCK = {
  session: "Sessão 2",
  track: "Hardware e Automação",
  // Pill e linha de abertura trocam do antes para o depois no horário
  status: { before: "Fechada", after: "Aberta" },
  opens: { label: "Abre às 16h45", before: "agendado", after: "aberta automaticamente" },
  closes: { label: "Fecha às 18h00", note: "agendado" },
  badge: "Automático",
};

export const GUEST_LINK_MOCK = {
  tag: "Banca externa",
  title: ["Você foi convidado(a)", "para avaliar"],
  project: "Robô Seguidor de Linha",
  nameLabel: "Seu nome",
  // Digitado letra a letra no campo
  name: "Prof. Carla Mendes",
  action: "Começar avaliação",
  note: "Sem cadastro",
  link: "avalia.link/banca",
};

export const INCIDENTS_MOCK = {
  live: "Ao vivo",
  session: "Sessão 1 em andamento",
  // A primeira linha estoura o tempo e é prorrogada pelo menu
  overdue: {
    evaluator: "Ana Nunes",
    avatarColor: "#e3224b",
    project: "Robô Seguidor de Linha",
    status: { before: "Tempo esgotado", after: "Prorrogado" },
  },
  absent: {
    evaluator: "Rafael Costa",
    avatarColor: "#8b3fd0",
    project: "Mini Usina Solar",
    status: "Ausente",
  },
  menu: {
    extend: "Prorrogar +10 min",
    reopen: "Reabrir avaliação",
    noShow: "Marcar ausência",
  },
};
