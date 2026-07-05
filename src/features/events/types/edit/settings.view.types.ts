import { ViewMeta } from "@/app/contexts/navigation/InternalNavigationContext/types";

// Tipos de views disponíveis nas configurações
import {
  FaEarthAmericas,
  FaFilePen,
  FaMessage,
  FaUserShield,
  FaUsers,
} from "react-icons/fa6";
import {
  MdAnalytics,
  MdFeedback,
  MdGrade,
  MdGroups,
  MdNotifications,
  MdSecurity,
  MdTune,
  MdUpload,
} from "react-icons/md";

export const SETTINGS_VIEWS = {
  GROUPS: "groups",
  VISIBILITY: "visibility",
  ROLES: "roles",
  CHAT: "chat",
  REGISTRATION: "registration",
  NOTIFICATIONS: "notifications",
  ANALYTICS: "analytics",
  EVALUATION: "evaluation",
  SUBMISSIONS: "submissions",
  FORM_BUILDER: "formBuilder",
  FEEDBACK: "feedback",
  COLLABORATION: "collaboration",
  SECURITY: "security",
  ADVANCED: "advanced",
} as const;

export type SettingsViewType =
  (typeof SETTINGS_VIEWS)[keyof typeof SETTINGS_VIEWS];

// Metadados de cada view
export type SettingsViewMeta<T extends string> = ViewMeta<T>;

export const SETTINGS_VIEW_METADATA: Record<
  SettingsViewType,
  SettingsViewMeta<SettingsViewType>
> = {
  [SETTINGS_VIEWS.GROUPS]: {
    id: SETTINGS_VIEWS.GROUPS,
    title: "Grupos de Configurações",
    description: "Selecione uma categoria para editar",
    icon: "FaCog",
  },
  [SETTINGS_VIEWS.VISIBILITY]: {
    id: SETTINGS_VIEWS.VISIBILITY,
    title: "Visibilidade do Evento",
    description: "Configura quem consegue ver e acessar este evento.",
    icon: FaEarthAmericas,
  },
  [SETTINGS_VIEWS.ROLES]: {
    id: SETTINGS_VIEWS.ROLES,
    title: "Permissões por Cargo",
    description: "Defina permissões específicas por papel.",
    icon: FaUserShield,
  },
  [SETTINGS_VIEWS.CHAT]: {
    id: SETTINGS_VIEWS.CHAT,
    title: "Chat / Comunicação",
    description: "Configurações do chat interno.",
    icon: FaMessage,
  },
  [SETTINGS_VIEWS.REGISTRATION]: {
    id: SETTINGS_VIEWS.REGISTRATION,
    title: "Inscrições / Participantes",
    description:
      "Opções relacionadas à inscrição e gerenciamento de participantes.",
    icon: FaUsers,
  },
  [SETTINGS_VIEWS.NOTIFICATIONS]: {
    id: SETTINGS_VIEWS.NOTIFICATIONS,
    title: "Notificações",
    description: "Configurações de notificações do evento.",
    icon: MdNotifications,
  },
  [SETTINGS_VIEWS.ANALYTICS]: {
    id: SETTINGS_VIEWS.ANALYTICS,
    title: "Analytics",
    description: "Ative para coletar métricas de uso e desempenho do evento.",
    icon: MdAnalytics,
  },
  [SETTINGS_VIEWS.EVALUATION]: {
    id: SETTINGS_VIEWS.EVALUATION,
    title: "Avaliação",
    description: "Opções relacionadas à avaliação do evento.",
    icon: MdGrade,
  },
  [SETTINGS_VIEWS.SUBMISSIONS]: {
    id: SETTINGS_VIEWS.SUBMISSIONS,
    title: "Submissões / Projetos",
    description:
      "Opções relacionadas ao recebimento e comportamento das submissões.",
    icon: MdUpload,
  },
  [SETTINGS_VIEWS.FORM_BUILDER]: {
    id: SETTINGS_VIEWS.FORM_BUILDER,
    title: "Formulários Personalizados",
    description:
      "Configurações para o form builder e comportamento dos formulários.",
    icon: FaFilePen,
  },
  [SETTINGS_VIEWS.FEEDBACK]: {
    id: SETTINGS_VIEWS.FEEDBACK,
    title: "Feedback & Transparência",
    description: "Opções para coleta, anonimato e visibilidade de feedbacks.",
    icon: MdFeedback,
  },
  [SETTINGS_VIEWS.COLLABORATION]: {
    id: SETTINGS_VIEWS.COLLABORATION,
    title: "Colaboração em Tempo Real",
    description: "Opções para edição colaborativa.",
    icon: MdGroups,
  },
  [SETTINGS_VIEWS.SECURITY]: {
    id: SETTINGS_VIEWS.SECURITY,
    title: "Segurança & Compliance",
    description: "Configurações de auditoria e exportação de dados.",
    icon: MdSecurity,
  },
  [SETTINGS_VIEWS.ADVANCED]: {
    id: SETTINGS_VIEWS.ADVANCED,
    title: "Configurações Avançadas",
    description: "Congelar, duplicar, exportar e excluir o evento.",
    icon: MdTune,
  },
};
