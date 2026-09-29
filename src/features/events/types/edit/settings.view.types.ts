import { ViewMeta } from "@/app/contexts/navigation/InternalNavigationContext/types";

// Tipos de views disponíveis nas configurações
import {
  FaEarthAmericas,
  FaFilePen,
  FaUserShield,
  FaUsers,
} from "react-icons/fa6";
import {
  MdFeedback,
  MdGrade,
  MdGroups,
  MdNotifications,
  MdSummarize,
  MdTune,
  MdUpload,
  MdVisibility,
} from "react-icons/md";

export const SETTINGS_VIEWS = {
  GROUPS: "groups",
  VISIBILITY: "visibility",
  ROLES: "roles",
  DISPLAY: "display",
  REGISTRATION: "registration",
  NOTIFICATIONS: "notifications",
  EVALUATION: "evaluation",
  SUBMISSIONS: "submissions",
  FORM_BUILDER: "formBuilder",
  FEEDBACK: "feedback",
  COLLABORATION: "collaboration",
  REPORTS: "reports",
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
  [SETTINGS_VIEWS.DISPLAY]: {
    id: SETTINGS_VIEWS.DISPLAY,
    title: "Exibição Pública",
    description: "Controla o que aparece na página pública do evento.",
    icon: MdVisibility,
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
  [SETTINGS_VIEWS.EVALUATION]: {
    id: SETTINGS_VIEWS.EVALUATION,
    title: "Avaliação",
    description: "Opções relacionadas à avaliação do evento.",
    icon: MdGrade,
  },
  [SETTINGS_VIEWS.SUBMISSIONS]: {
    id: SETTINGS_VIEWS.SUBMISSIONS,
    title: "Projetos e Prazo de Avaliação",
    description:
      "Prazo pra avaliação dos projetos e permissão de editá-los depois desse prazo.",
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
  [SETTINGS_VIEWS.REPORTS]: {
    id: SETTINGS_VIEWS.REPORTS,
    title: "Relatórios",
    description: "Quem pode gerar relatórios e a aparência padrão deles.",
    icon: MdSummarize,
  },
  [SETTINGS_VIEWS.ADVANCED]: {
    id: SETTINGS_VIEWS.ADVANCED,
    title: "Configurações Avançadas",
    description: "Exportar os dados do evento.",
    icon: MdTune,
  },
};
