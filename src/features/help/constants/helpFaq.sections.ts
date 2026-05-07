import { HelpFaqItem } from "@/shared/types/features/help/help-faq.types";
import { CompleteDocumentationPaths } from "@/shared/constants/paths/main/documentationPaths";

export const HELP_CENTER_FAQ_SECTIONS: HelpFaqItem[] = [
  // ─── Eventos ──────────────────────────────────────────────────────────────
  {
    id: "faq-1",
    category: "Eventos",
    question: "Como criar um evento acadêmico?",
    answer:
      "Acesse o menu 'Eventos' e clique em 'Novo Evento'. Preencha o nome, data, descrição e adicione os projetos que serão avaliados. Você pode criar o formulário de avaliação diretamente dentro do evento ou vincular um formulário existente.",
    docLink: CompleteDocumentationPaths.EVENTS_CREATION,
  },
  {
    id: "faq-2",
    category: "Eventos",
    question: "Posso ter múltiplos avaliadores em um evento?",
    answer:
      "Sim. Ao criar ou editar um evento, você pode convidar outros professores como co-avaliadores. Cada avaliador preenche o formulário de forma independente, e o sistema consolida as notas automaticamente com base nas configurações de peso definidas.",
    docLink: CompleteDocumentationPaths.EVENTS_COLLABORATORS,
  },
  {
    id: "faq-3",
    category: "Eventos",
    question: "O que acontece após encerrar um evento?",
    answer:
      "Após encerrar o evento, o sistema consolida todas as avaliações dos múltiplos avaliadores e gera relatórios com médias, desvios e rankings. Você pode exportar os resultados em PDF, XLSX ou compartilhar o relatório diretamente com alunos.",
    docLink: CompleteDocumentationPaths.EVENTS_CLOSING,
  },
  {
    id: "faq-4",
    category: "Eventos",
    question: "Como agendar um evento para uma data futura?",
    answer:
      "Durante a criação do evento, você pode definir a data de início e término. O evento ficará com status 'Agendado' até a data de início, quando muda automaticamente para 'Em andamento'. Você pode editar as datas a qualquer momento antes do início.",
    docLink: CompleteDocumentationPaths.EVENTS_SCHEDULING,
  },
  {
    id: "faq-5",
    category: "Eventos",
    question: "É possível vincular disciplinas a um evento?",
    answer:
      "Sim. Ao configurar o evento, você pode associá-lo a uma ou mais disciplinas da instituição. Isso facilita a organização dos projetos por área e permite gerar relatórios segmentados por disciplina.",
    docLink: CompleteDocumentationPaths.EVENTS_DISCIPLINES,
  },

  // ─── Formulários ──────────────────────────────────────────────────────────
  {
    id: "faq-6",
    category: "Formulários",
    question: "Qual a diferença entre Formulário Individual e Formulário de Evento?",
    answer:
      "O Formulário Individual é criado de forma independente por um professor e pode ser vinculado a um evento posteriormente. O Formulário de Evento é criado dentro de um evento e permite colaboração em tempo real entre múltiplos avaliadores via CRDT (Yjs).",
    docLink: CompleteDocumentationPaths.FORM_BUILDER,
  },
  {
    id: "faq-7",
    category: "Formulários",
    question: "Como configurar pesos e critérios de avaliação?",
    answer:
      "Dentro do construtor de formulários, você pode definir peso para cada seção e cada questão. O sistema calcula automaticamente a nota final ponderada. Você também pode usar o tipo 'Rubrica' para definir níveis de desempenho com descrições detalhadas.",
    docLink: CompleteDocumentationPaths.FORM_BUILDER_FIELDS,
  },
  {
    id: "faq-8",
    category: "Formulários",
    question: "Como usar templates de formulários?",
    answer:
      "Na tela de criação de formulários, selecione 'Usar template'. Você pode escolher templates pré-definidos (TCC, Feira de Ciências, Projeto Integrador) ou templates criados por você anteriormente. Todos os campos ficam editáveis após a importação.",
    docLink: CompleteDocumentationPaths.FORM_BUILDER_BUILDING,
  },
  {
    id: "faq-9",
    category: "Formulários",
    question: "Os formulários funcionam offline?",
    answer:
      "Sim. As avaliações podem ser preenchidas offline durante o evento. O sistema armazena as respostas localmente e sincroniza automaticamente quando a conexão é restabelecida. Uma indicação visual mostra o status de sincronização.",
    docLink: CompleteDocumentationPaths.EVALUATIONS_HOW,
  },
  {
    id: "faq-10",
    category: "Formulários",
    question: "Quais tipos de questão estão disponíveis no construtor?",
    answer:
      "O construtor oferece: escala linear, múltipla escolha, caixas de seleção, texto curto, texto longo, rubrica por níveis de desempenho, upload de arquivo, data, hora, e-mail, número, grade de múltipla escolha e grade de caixas de seleção.",
    docLink: CompleteDocumentationPaths.FORM_BUILDER_FIELDS,
  },
  {
    id: "faq-11",
    category: "Formulários",
    question: "Posso visualizar o formulário antes de publicar?",
    answer:
      "Sim. O construtor possui um modo de preview que simula exatamente como o avaliador verá o formulário. Você pode alternar entre a visão de edição e preview a qualquer momento sem perder as alterações.",
    docLink: CompleteDocumentationPaths.FORM_BUILDER_PREVIEW,
  },
  {
    id: "faq-12",
    category: "Formulários",
    question: "Como funciona a colaboração em tempo real nos formulários de evento?",
    answer:
      "Formulários do tipo Evento usam tecnologia CRDT (Yjs) para sincronizar edições entre múltiplos professores simultaneamente. Você vê em tempo real quem está editando e quais campos estão sendo modificados, sem conflitos de versão.",
    docLink: CompleteDocumentationPaths.FORM_BUILDER,
  },

  // ─── Projetos ─────────────────────────────────────────────────────────────
  {
    id: "faq-13",
    category: "Projetos",
    question: "Como cadastrar projetos em um evento?",
    answer:
      "Dentro do evento, acesse a aba 'Projetos' e clique em 'Adicionar Projeto'. Preencha o nome, equipe responsável, descrição e área de conhecimento. Você pode importar projetos em lote via arquivo CSV.",
    docLink: CompleteDocumentationPaths.PROJECTS_SUBMISSION,
  },
  {
    id: "faq-14",
    category: "Projetos",
    question: "Alunos conseguem ver suas avaliações?",
    answer:
      "Alunos e visitantes têm acesso apenas à visualização de eventos e projetos públicos. As notas e feedbacks são compartilhados somente após o encerramento do evento, conforme as configurações de visibilidade definidas pelo organizador.",
    docLink: CompleteDocumentationPaths.PROJECTS_TRACKING,
  },
  {
    id: "faq-15",
    category: "Projetos",
    question: "Como organizar a equipe responsável por um projeto?",
    answer:
      "Ao cadastrar ou editar um projeto, você pode adicionar os integrantes da equipe informando nome e, opcionalmente, e-mail. Isso fica registrado no relatório final e pode ser exibido para os avaliadores durante a avaliação.",
    docLink: CompleteDocumentationPaths.PROJECTS_TEAM,
  },
  {
    id: "faq-16",
    category: "Projetos",
    question: "Como acompanhar o progresso das avaliações por projeto?",
    answer:
      "Na aba 'Projetos' do evento, cada projeto exibe um indicador de progresso mostrando quantos avaliadores já preencheram o formulário. Você pode ver o status em tempo real e identificar projetos pendentes de avaliação.",
    docLink: CompleteDocumentationPaths.PROJECTS_TRACKING,
  },

  // ─── Avaliações ───────────────────────────────────────────────────────────
  {
    id: "faq-17",
    category: "Avaliações",
    question: "Como avaliar um projeto durante o evento?",
    answer:
      "Acesse o evento ativo, selecione o projeto que deseja avaliar e clique em 'Avaliar'. Preencha o formulário de avaliação e clique em 'Salvar'. Você pode salvar parcialmente e retomar depois, mesmo sem conexão.",
    docLink: CompleteDocumentationPaths.EVALUATIONS_HOW,
  },
  {
    id: "faq-18",
    category: "Avaliações",
    question: "Como delegar a avaliação de projetos para outros professores?",
    answer:
      "No painel do evento, acesse 'Avaliadores' e atribua projetos específicos a cada avaliador. Você pode distribuir os projetos manualmente ou usar a distribuição automática por sorteio. Cada avaliador recebe notificação com os projetos sob sua responsabilidade.",
    docLink: CompleteDocumentationPaths.EVALUATIONS_DELEGATION,
  },
  {
    id: "faq-19",
    category: "Avaliações",
    question: "É possível editar uma avaliação já enviada?",
    answer:
      "Sim, enquanto o evento estiver em andamento. Acesse o projeto avaliado e clique em 'Editar avaliação'. Após o encerramento do evento, as avaliações ficam bloqueadas para garantir a integridade dos relatórios.",
    docLink: CompleteDocumentationPaths.EVALUATIONS_TRACKING,
  },

  // ─── Relatórios ───────────────────────────────────────────────────────────
  {
    id: "faq-20",
    category: "Relatórios",
    question: "Como exportar o relatório final do evento?",
    answer:
      "Após encerrar o evento, acesse 'Relatórios' e selecione o evento desejado. Você pode exportar em PDF com formatação completa, XLSX para análise em planilha, ou gerar um link compartilhável com visualização online.",
    docLink: CompleteDocumentationPaths.REPORTS_EXPORT,
  },
  {
    id: "faq-21",
    category: "Relatórios",
    question: "O que é consolidação de avaliações?",
    answer:
      "Consolidação é o processo de combinar as notas de múltiplos avaliadores em uma nota final. O sistema suporta diferentes métodos: média simples, média ponderada por avaliador, e exclusão de outliers. A configuração é feita por evento.",
    docLink: CompleteDocumentationPaths.REPORTS_EVALUATIONS,
  },
  {
    id: "faq-22",
    category: "Relatórios",
    question: "Como personalizar o relatório antes de exportar?",
    answer:
      "Na tela de relatórios, você pode escolher quais seções incluir (resumo executivo, notas por critério, comentários, ranking), configurar o logo da instituição e selecionar o nível de detalhamento. As preferências são salvas para o próximo export.",
    docLink: CompleteDocumentationPaths.REPORTS_CUSTOMIZATION,
  },
  {
    id: "faq-23",
    category: "Relatórios",
    question: "Consigo comparar o desempenho entre diferentes eventos?",
    answer:
      "Sim. A seção 'Desempenho' nos relatórios permite comparar médias, distribuição de notas e evolução entre eventos da mesma disciplina ou período. Útil para identificar tendências ao longo dos semestres.",
    docLink: CompleteDocumentationPaths.REPORTS_PERFORMANCE,
  },

  // ─── Conta e configurações ────────────────────────────────────────────────
  {
    id: "faq-24",
    category: "Conta",
    question: "Como convidar outros professores para a plataforma?",
    answer:
      "Acesse 'Configurações > Instituição' e clique em 'Convidar membro'. Digite o e-mail institucional do professor. Ele receberá um convite por e-mail com instruções para criar a conta.",
    docLink: CompleteDocumentationPaths.SETTINGS_INSTITUTION,
  },
  {
    id: "faq-25",
    category: "Conta",
    question: "Como redefinir minha senha?",
    answer:
      "Na tela de login, clique em 'Esqueci minha senha' e informe seu e-mail. Você receberá um link de redefinição. Caso sua instituição use login via Google/provedor externo, a redefinição deve ser feita diretamente no provedor.",
    docLink: CompleteDocumentationPaths.SETTINGS_ACCOUNT,
  },
  {
    id: "faq-26",
    category: "Conta",
    question: "Como configurar as notificações do sistema?",
    answer:
      "Em 'Configurações > Notificações' você controla quais alertas receber: novos projetos cadastrados, avaliações pendentes, encerramento de eventos e relatórios prontos. As notificações chegam pelo app e opcionalmente por e-mail.",
    docLink: CompleteDocumentationPaths.SETTINGS_NOTIFICATIONS,
  },
  {
    id: "faq-27",
    category: "Conta",
    question: "Qual a diferença entre os perfis de acesso?",
    answer:
      "Existem três perfis: Avaliador (preenche formulários e visualiza seus próprios resultados), Gerente (cria eventos, gerencia projetos e avaliadores) e Administrador (acesso total incluindo configurações da instituição e convite de membros).",
    docLink: CompleteDocumentationPaths.ROLES,
  },
];