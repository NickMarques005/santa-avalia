import type {
  EventMainTask,
  EventTaskPhase,
  EventTimelineStepKey,
} from "@/features/events/types/event-task.types";
import images from "@/shared/utils/ui/images/images";

export const EVENT_SETUP_TASKS: readonly EventMainTask[] = [
  {
    key: "basic_info",
    label: "Informações básicas",
    phase: 1,
    description: "Nome, descrição e datas do evento preenchidos",
  },
  {
    key: "members",
    label: "Membros e organizadores",
    phase: 1,
    description: "Pelo menos um membro além do criador foi adicionado",
  },
  {
    key: "resources",
    label: "Recursos cadastrados",
    phase: 2,
    description: "Pelo menos um recurso (projeto, disciplina, etc) foi criado",
  },
  {
    key: "forms",
    label: "Formulários criados",
    phase: 2,
    description: "Pelo menos um formulário foi criado",
  },
  {
    key: "evaluations",
    label: "Avaliações configuradas",
    phase: 2,
    description: "Pelo menos um formulário foi vinculado a um projeto",
  },
  {
    key: "published",
    label: "Evento publicado",
    phase: 3,
    description: "Evento tornado visível aos participantes",
  },
  {
    key: "responses",
    label: "Avaliações iniciadas",
    phase: 3,
    description: "Pelo menos uma resposta de avaliação foi registrada",
  },
  {
    key: "closed",
    label: "Avaliações encerradas",
    phase: 4,
    description: "Período de avaliação encerrado para todos os formulários",
  },
  {
    key: "report",
    label: "Relatório gerado",
    phase: 4,
    description: "Pelo menos um relatório foi gerado para o evento",
  },
] as const;

export const PHASE_LABELS: Record<EventTaskPhase, string> = {
  1: "Preparação",
  2: "Configuração",
  3: "Execução",
  4: "Conclusão",
};

export const TIMELINE_STEP_LABELS: Record<EventTimelineStepKey, string> = {
  created: "Criado",
  published: "Publicado",
  started: "Início",
  ended: "Encerrado",
};

export const PHASE_CARD_BLURBS: Record<EventTaskPhase, string> = {
  1: "Planeje e organize as informações básicas do evento.",
  2: "Configure recursos, formulários e avaliações do evento.",
  3: "Publique o evento e acompanhe as avaliações em andamento.",
  4: "Finalize avaliações e gere relatórios para encerrar o evento.",
};

export const PHASE_OBJECTIVES: Record<EventTaskPhase, string> = {
  1: "Reúna as informações e a equipe que vão sustentar o evento: nome, período, descrição e ao menos um membro além de quem criou. É a base sobre a qual as próximas fases são construídas.",
  2: "Monte a estrutura de avaliação: cadastre os recursos (projetos, disciplinas etc), crie os formulários e vincule-os aos recursos certos. Sem isso, ninguém consegue avaliar nada.",
  3: "Torne o evento visível para os participantes e acompanhe as primeiras avaliações chegando — é o momento em que o trabalho de configuração começa a virar resultado.",
  4: "Encerre o período de avaliações e gere os relatórios finais. Fecha o ciclo do evento com os dados prontos para análise e divulgação.",
};

export const EVENT_TASK_CARD_BACKGROUND =
  images.event_images.background.event_task_card_background;

export const PHASE_TASK_ROW_HEIGHT = 32;
export const PHASE_TASK_LIST_GAP = 6;
export const PHASE_TASK_LIST_PADDING_TOP = 6;
export const PHASE_TASK_LIST_PADDING_BOTTOM = 12;
