export const ACCOUNT_VALIDATION_BODY_DEFAULTS = {
  title: "Solicitação de aprovação de conta",
  message: "Solicito a aprovação da minha conta para acesso ao sistema.",
};

export const ACCOUNT_REACTIVATION_BODY_DEFAULTS = {
  title: "Solicitação de reativação de conta",
  message: "Solicito a reativação da minha conta.",
};

export const ROLE_CHANGE_BODY_DEFAULTS = {
  title: "Solicitação de alteração de cargo",
};

export const EVENT_ACCESS_BODY_DEFAULTS = {
  title: (eventTitle: string) =>
    `Solicitação de acesso ao evento: ${eventTitle}`,
  message: "Solicito acesso a este evento.",
};

export const PROJECT_EVALUATION_BODY_DEFAULTS = {
  title: (projectTitle: string) => `Solicitação de avaliação: ${projectTitle}`,
  message: "Solicito a avaliação deste projeto.",
};
