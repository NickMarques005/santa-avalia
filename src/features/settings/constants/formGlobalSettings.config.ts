// formGlobalSettings.config.ts
import { RiFileAddLine, RiFileTextLine, RiHistoryLine, RiNotificationLine, RiSendPlaneLine, RiStarLine } from "react-icons/ri";
import { SettingOption, SettingSection } from "@/features/form/types/form-settings.types";
import { FormGlobalSettings } from "@/features/settings/types/formGlobalSettings.types";

/**
 * Seções agrupadas da página "Settings > Form Builder" — cada `settingKey`
 * bate 1:1 com um campo de `FormGlobalSettings` (chave flat, sem aninhamento
 * como em `FORM_SETTINGS_CONFIG`). `defaultThemeColor` fica de fora (renderizado
 * à parte com `ThemeSidebarColorContent`, não cabe no set de `controlType`s).
 */
export const FORM_GLOBAL_SETTINGS_SECTIONS: SettingSection[] = [{
  id: "creation",
  title: "Estrutura e criação",
  description: "Como novas perguntas e formulários nascem por padrão",
  icon: RiFileAddLine,
  options: [{
    id: "default-questions-required",
    title: "Perguntas obrigatórias por padrão",
    description: "Novas perguntas já nascem marcadas como obrigatórias",
    settingKey: "defaultQuestionsRequired",
    defaultValue: false,
    controlType: "toggle",
  }, {
    id: "default-show-question-numbers",
    title: "Numeração automática de perguntas",
    description: "Formulários novos já nascem numerando as perguntas (\"1.\", \"2.\"...)",
    settingKey: "defaultShowQuestionNumbers",
    defaultValue: true,
    controlType: "toggle",
  }, {
    id: "default-one-question-per-page",
    title: "Uma pergunta por página",
    description: "Formulários novos já nascem no modo quiz (uma questão por vez)",
    settingKey: "defaultOneQuestionPerPage",
    defaultValue: false,
    controlType: "toggle",
  }, {
    id: "confirm-before-delete-question",
    title: "Confirmar antes de excluir pergunta",
    description: "Pede confirmação sempre que você excluir uma pergunta no builder",
    settingKey: "confirmBeforeDeleteQuestion",
    defaultValue: false,
    controlType: "toggle",
  }],
}, {
  id: "evaluation",
  title: "Avaliação e pontuação",
  description: "Escala de pontuação padrão para formulários novos",
  icon: RiStarLine,
  options: [{
    id: "default-scoring-mode",
    title: "Modo de pontuação padrão",
    description: "Define se formulários novos já nascem com pontuação ativada",
    settingKey: "defaultScoringMode",
    defaultValue: "none",
    controlType: "select",
    selectOptions: [{
      value: "none",
      label: "Sem pontuação",
      description: "Apenas coleta de dados",
    }, {
      value: "enabled",
      label: "Ativado",
      description: "Pontuação automática",
    }],
  }, {
    id: "default-max-score",
    title: "Nota máxima padrão",
    description: "Escala de pontuação usada em formulários novos (ex: 10, 100)",
    settingKey: "defaultMaxScore",
    defaultValue: 10,
    controlType: "number",
    min: 1,
    max: 1000,
    step: 1,
    showWhen: {
      settingKey: "defaultScoringMode",
      value: ["enabled"],
    },
  }],
}, {
  id: "submission",
  title: "Envio e respostas",
  description: "Comportamento padrão de submissão para formulários novos",
  icon: RiSendPlaneLine,
  options: [{
    id: "default-submission-mode",
    title: "Modo de submissão padrão",
    description: "Define se avaliações podem ser editadas após o envio em formulários novos",
    settingKey: "defaultSubmissionMode",
    defaultValue: "singleWithRevision",
    controlType: "select",
    selectOptions: [{
      value: "single",
      label: "Única",
      description: "Não pode editar depois",
    }, {
      value: "singleWithRevision",
      label: "Única com revisão",
      description: "Pode editar até o fim do evento",
    }, {
      value: "multiple",
      label: "Múltiplas",
      description: "Permite reavaliações",
    }],
  }, {
    id: "default-confirmation-message",
    title: "Mensagem de confirmação padrão",
    description: "Texto exibido após o envio em formulários novos (pode editar por formulário depois)",
    settingKey: "defaultConfirmationMessage",
    defaultValue: "",
    controlType: "text",
  }],
}, {
  id: "notifications",
  title: "Notificações",
  description: "Alertas sobre novas respostas",
  icon: RiNotificationLine,
  options: [{
    id: "default-notify-on-submission",
    title: "Notificar ao receber avaliação",
    description: "Formulários novos já nascem notificando você a cada envio recebido",
    settingKey: "defaultNotifyOnSubmission",
    defaultValue: true,
    controlType: "toggle",
  }],
}, {
  id: "form-session",
  title: "Sessão do formulário",
  description: "O que acontece com o formulário quando você sai do editor",
  icon: RiFileTextLine,
  options: [{
    id: "form-session-on-exit",
    title: "Ao sair do formulário",
    description: "Escolha se o formulário continua aberto para você voltar de onde parou ou se fecha quando você sai. Nenhuma alteração é perdida",
    settingKey: "formSessionOnExit",
    defaultValue: "ask",
    controlType: "select",
    selectOptions: [{
      value: "ask",
      label: "Perguntar",
      description: "Pergunta a cada saída do editor",
    }, {
      value: "keep",
      label: "Manter aberto",
      description: "Continua aberto para você voltar depois",
    }, {
      value: "close",
      label: "Fechar",
      description: "Fecha ao sair do editor",
    }],
  }],
}, {
  id: "versioning",
  title: "Versionamento",
  description: "Controle de versões durante a edição de formulários",
  icon: RiHistoryLine,
  options: [{
    id: "auto-versioning-enabled",
    title: "Versionamento automático",
    description: "Cria versões automaticamente durante a edição (a cada 2h ou ao sair com edições suficientes). Desative para só criar versões manualmente.",
    settingKey: "autoVersioningEnabled",
    defaultValue: true,
    controlType: "toggle",
  }],
}];

export function findGlobalSettingOption(settingKey: string): SettingOption | undefined {
  for (const section of FORM_GLOBAL_SETTINGS_SECTIONS) {
    const found = section.options.find((option) => option.settingKey === settingKey);
    if (found) return found;
  }
  return undefined;
}

export function shouldShowGlobalOption(
  option: SettingOption,
  currentValues: FormGlobalSettings,
): boolean {
  if (!option.showWhen) return true;
  const actualValue = currentValues[option.showWhen.settingKey as keyof FormGlobalSettings];
  const expectedValue = option.showWhen.value;
  if (Array.isArray(expectedValue)) {
    return expectedValue.includes(actualValue as never);
  }
  return actualValue === expectedValue;
}
