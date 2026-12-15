import { HelpFaqItem } from "@/features/help/types/help-faq.types";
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
    question:
      "Posso ter vários avaliadores em um evento?",
    answer:
      "Sim. Adicione pessoas à equipe em Evento > Membros, por convite, pedido de entrada ou adição direta, e vincule os avaliadores a cada projeto. Cada avaliador preenche o formulário de forma independente, e as notas são consolidadas conforme o método do evento: média simples ou média ponderada pelo peso de cada avaliador.",
    docLink: CompleteDocumentationPaths.EVENTS_COLLABORATORS,
  },
  {
    id: "faq-3",
    category: "Eventos",
    question: "O que acontece após encerrar um evento?",
    answer:
      "Ao encerrar o evento, as avaliações são consolidadas e os relatórios passam a refletir o resultado final. Você pode gerar relatórios e exportá-los em PDF, Word, XLSX ou CSV, e publicar os resultados para o público, se o evento permitir.",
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
      "Sim. As disciplinas ficam no evento e os projetos podem ser associados a elas, o que facilita organizar por área e gerar relatórios por disciplina.",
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
      "Com a pontuação ativada, você define o peso de cada seção e de cada questão, e o peso das opções nas questões de escolha. O sistema calcula a nota final ponderada. Quando o evento tem vários avaliadores, o método de consolidação é definido nas configurações do evento.",
    docLink: CompleteDocumentationPaths.FORM_BUILDER_SCORING,
  },
  {
    id: "faq-8",
    category: "Formulários",
    question:
      "Como reaproveitar formulários, disciplinas e relatórios?",
    answer:
      "Em Biblioteca > Templates você salva formulários, disciplinas e relatórios como templates próprios e os reaplica quando quiser. Depois de aplicado, tudo continua editável.",
    docLink: CompleteDocumentationPaths.FORM_BUILDER_BUILDING,
  },
  {
    id: "faq-9",
    category: "Formulários",
    question:
      "Minhas respostas são salvas automaticamente?",
    answer:
      "Sim. Enquanto você preenche uma avaliação, as respostas são salvas como rascunho automaticamente, e você pode retomar depois. É preciso estar conectado à internet; o app não funciona offline.",
    docLink: CompleteDocumentationPaths.EVALUATIONS_HOW,
  },
  {
    id: "faq-10",
    category: "Formulários",
    question: "Quais tipos de questão estão disponíveis no construtor?",
    answer:
      "O construtor oferece: resposta curta, parágrafo, e-mail, número, múltipla escolha, caixas de seleção, lista suspensa, escala linear, avaliação por estrelas, grade de múltipla escolha, grade de caixas de seleção, data, hora, upload de arquivo e assinatura. Também há blocos de conteúdo, como vídeo.",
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
      "Dentro do evento, abra Recursos > Projetos e adicione o projeto, informando nome, descrição e os integrantes da equipe. Vincule cada projeto a um formulário e a avaliadores para que ele possa ser avaliado.",
    docLink: CompleteDocumentationPaths.PROJECTS_SUBMISSION,
  },
  {
    id: "faq-14",
    category: "Projetos",
    question:
      "Os participantes dos projetos conseguem ver as avaliações?",
    answer:
      "Não há perfil de aluno. O público visita apenas eventos e projetos públicos, sem login. A premiação só aparece se o organizador divulgar os resultados depois do encerramento; as notas só ficam públicas se a configuração do evento permitir.",
    docLink: CompleteDocumentationPaths.PUBLIC_AREA,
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
      "No acompanhamento do evento, a aba Projetos mostra o progresso de cada projeto e a aba Avaliações lista o andamento por avaliador. Assim você identifica o que ainda está pendente em tempo real.",
    docLink: CompleteDocumentationPaths.PROJECTS_TRACKING,
  },

  // ─── Avaliações ───────────────────────────────────────────────────────────
  {
    id: "faq-17",
    category: "Avaliações",
    question: "Como avaliar um projeto durante o evento?",
    answer:
      "Acesse o evento ativo, abra o projeto que deseja avaliar e inicie a avaliação. Preencha o formulário: as respostas são salvas como rascunho automaticamente e você pode retomar depois. Ao terminar, envie a avaliação.",
    docLink: CompleteDocumentationPaths.EVALUATIONS_HOW,
  },
  {
    id: "faq-18",
    category: "Avaliações",
    question:
      "Como definir quem avalia cada projeto?",
    answer:
      "Os avaliadores são vinculados aos projetos junto com o formulário, nas sessões do evento. Cada avaliador recebe uma notificação com os projetos sob sua responsabilidade.",
    docLink: CompleteDocumentationPaths.EVALUATIONS_LINKS,
  },
  {
    id: "faq-19",
    category: "Avaliações",
    question: "É possível editar uma avaliação já enviada?",
    answer:
      "Depois de enviada, a avaliação fica registrada. Para refazê-la, quem gerencia as avaliações do evento precisa reabri-la. Com o evento encerrado, as avaliações ficam bloqueadas para garantir a integridade dos relatórios.",
    docLink: CompleteDocumentationPaths.EVALUATIONS_TRACKING,
  },

  // ─── Relatórios ───────────────────────────────────────────────────────────
  {
    id: "faq-20",
    category: "Relatórios",
    question: "Como exportar o relatório final do evento?",
    answer:
      "Com o evento encerrado, crie o relatório em Recursos > Relatórios do evento ou em Biblioteca > Relatórios. Você pode exportar em PDF, Word, XLSX ou CSV, e compartilhar o relatório por link.",
    docLink: CompleteDocumentationPaths.REPORTS_EXPORT,
  },
  {
    id: "faq-21",
    category: "Relatórios",
    question: "O que é consolidação de avaliações?",
    answer:
      "Consolidação é a combinação das notas de vários avaliadores em uma nota final. O sistema oferece média simples e média ponderada pelo peso de cada avaliador, configuradas por evento. Notas fora do padrão são apenas sinalizadas; nenhuma é excluída automaticamente.",
    docLink: CompleteDocumentationPaths.REPORTS_EVALUATIONS,
  },
  {
    id: "faq-22",
    category: "Relatórios",
    question: "Como personalizar o relatório antes de exportar?",
    answer:
      "Ao criar o relatório, você escolhe quais seções incluir (como resumo, notas por critério, comentários e notas dos projetos) e se o logo aparece. Configurações salvas podem ser reaproveitadas como template.",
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
    question:
      "Como adicionar pessoas a um evento?",
    answer:
      "Em Evento > Membros, quem tem permissão envia um convite (válido por 7 dias) ou adiciona a pessoa diretamente, quando o evento permite. Eventos com inscrições abertas também recebem pedidos de entrada. A pessoa precisa ter uma conta no Santa Avalia.",
    docLink: CompleteDocumentationPaths.ROLES_EVENT_PERMISSIONS,
  },
  {
    id: "faq-25",
    category: "Conta",
    question: "Como redefinir minha senha?",
    answer:
      "Na tela de login, clique em Esqueci minha senha e informe seu e-mail para receber o link de redefinição. Se você entra só por Google ou Microsoft, não há senha no Santa Avalia: a redefinição é feita no provedor. Já logado, troque a senha em Configurações > Senha e Segurança.",
    docLink: CompleteDocumentationPaths.ACCOUNT_ACCESS,
  },
  {
    id: "faq-26",
    category: "Conta",
    question: "Como configurar as notificações do sistema?",
    answer:
      "Em Configurações > Notificações você liga ou desliga cada categoria por canal: Eventos, Convites e participação, Avaliações, Resultados e relatórios, Tarefas, e Conta e solicitações. Os canais são No app, Push (por dispositivo) e E-mail; avaliações e tarefas não têm e-mail.",
    docLink: CompleteDocumentationPaths.SETTINGS,
  },
  {
    id: "faq-27",
    category: "Conta",
    question: "Qual a diferença entre os perfis de acesso?",
    answer:
      "Há três papéis. Avaliador avalia os projetos vinculados a ele. Gerente cria e gerencia eventos, formulários e relatórios. Administrador gerencia usuários, eventos, relatórios e o sistema. Dentro de cada evento, o que cada papel pode fazer depende das permissões do evento.",
    docLink: CompleteDocumentationPaths.ROLES,
  },
];