// formSettings.config.ts
import { FormSettings, SettingOption, SettingSection } from "@/features/form/types/form-settings.types";
import { formVisibilityOptions } from "@/features/form/constants/formVisibility.constants";

/**
 * Configuração completa de todas as seções do formulário
 */
import { RiFileChartLine, RiGlobalLine, RiNotificationLine, RiSendPlaneLine, RiStarLine, RiUserLine } from "react-icons/ri";
export const FORM_SETTINGS_CONFIG: SettingSection[] = [{
  id: "visibility",
  title: "Visibilidade",
  description: "Controle quem pode acessar este formulário",
  icon: RiGlobalLine,
  options: [{
    id: "visibility",
    title: "Visibilidade",
    description: "Define quem pode visualizar e localizar este formulário",
    settingKey: "visibility",
    defaultValue: "private",
    controlType: "select",
    selectOptions: formVisibilityOptions
  }]
}, {
  id: "experience",
  title: "Experiência do Avaliador",
  description: "Configure como o formulário será apresentado durante a avaliação",
  icon: RiUserLine,
  options: [{
    id: "show-question-numbers",
    title: "Mostrar números das perguntas",
    description: "Numera automaticamente todas as perguntas do formulário",
    settingKey: "experience.showQuestionNumbers",
    defaultValue: true,
    controlType: "toggle"
  }, {
    id: "one-question-per-page",
    title: "Uma pergunta por página",
    description: "Mostra apenas uma questão por vez (modo quiz)",
    settingKey: "experience.oneQuestionPerPage",
    defaultValue: false,
    controlType: "toggle"
  }, {
    id: "show-section-progress",
    title: "Mostrar progresso por seção",
    description: "Exibe barra indicando o progresso em cada seção do formulário",
    settingKey: "experience.showSectionProgress",
    defaultValue: true,
    controlType: "toggle"
  }, {
    id: "auto-save-draft",
    title: "Salvar rascunho automaticamente",
    description: "Salva automaticamente as respostas enquanto o avaliador preenche",
    settingKey: "experience.autoSaveDraft",
    defaultValue: true,
    controlType: "toggle"
  }, {
    id: "confirm-before-submit",
    title: "Confirmar antes de enviar",
    description: "Solicita confirmação antes de finalizar a avaliação",
    settingKey: "experience.confirmBeforeSubmit",
    defaultValue: true,
    controlType: "toggle"
  }, {
    id: "shuffle-questions",
    title: "Embaralhar ordem das perguntas",
    description: "Randomiza a ordem das perguntas para cada avaliador (útil para evitar viés)",
    settingKey: "experience.shuffleQuestions",
    defaultValue: false,
    controlType: "toggle"
  }]
}, {
  id: "evaluation",
  title: "Avaliação e Pontuação",
  description: "Configure como as notas serão calculadas e apresentadas",
  icon: RiStarLine,
  options: [{
    id: "scoring-mode",
    title: "Modo de pontuação",
    description: "Define como o formulário atribuirá notas aos projetos",
    settingKey: "evaluation.scoringMode",
    defaultValue: "none",
    controlType: "select",
    selectOptions: [{
      value: "none",
      label: "Sem pontuação",
      description: "Apenas coleta de dados"
    }, {
      value: "enabled",
      label: "Ativado",
      description: "Pontuação automática"
    }]
  }, {
    id: "require-manual-final-grade",
    title: "Exigir nota final do avaliador",
    description: "O avaliador informa uma nota ao finalizar. Use quando o formulário não tem pontuação automática, mas você quer uma nota por avaliação.",
    settingKey: "evaluation.requireManualFinalGrade",
    defaultValue: false,
    controlType: "toggle",
    showWhen: {
      settingKey: "evaluation.scoringMode",
      value: ["none"]
    }
  }, {
    id: "max-score",
    title: "Nota máxima",
    description: "Escala de pontuação do formulário (ex: 10, 100)",
    settingKey: "evaluation.maxScore",
    defaultValue: 10,
    controlType: "number",
    min: 1,
    max: 1000,
    step: 1,
    // A média está na escala da nota: muda junto, na mesma proporção.
    rescaleSettingKeys: ["evaluation.averageScore"],
    showWhen: {
      settingKey: "evaluation.scoringMode",
      value: ["enabled"],
      anyOf: [{ settingKey: "evaluation.requireManualFinalGrade", value: true }]
    }
  }, {
    id: "set-average-score",
    title: "Definir nota média",
    description: "Define a nota considerada como média (usada para classificar notas abaixo/acima da média). Fica entre 0 e a nota máxima do formulário.",
    settingKey: "evaluation.setAverageScore",
    defaultValue: false,
    controlType: "toggle-with-meta",
    metaLabel: "Nota média",
    metaSettingKey: "evaluation.averageScore",
    // Limites, passo e valor inicial seguem a nota máxima (averageScoreRules.helper).
    metaMaxSettingKey: "evaluation.maxScore",
    showWhen: {
      settingKey: "evaluation.scoringMode",
      value: ["enabled"]
    }
  }, {
    id: "require-justification-below-average",
    title: "Exigir justificativa para notas abaixo da média",
    description: "Quando ativo, o avaliador deve escrever um comentário se atribuir nota abaixo da média definida",
    settingKey: "evaluation.requireJustificationBelowAverage",
    defaultValue: false,
    controlType: "toggle",
    showWhen: {
      settingKey: "evaluation.setAverageScore",
      value: true
    }
  }, {
    id: "show-weights-to-evaluator",
    title: "Mostrar pesos para o avaliador",
    description: "Exibe o peso de cada questão durante a avaliação",
    settingKey: "evaluation.showWeightsToEvaluator",
    defaultValue: true,
    controlType: "toggle",
    showWhen: {
      settingKey: "evaluation.scoringMode",
      value: ["enabled"]
    }
  }, {
    id: "allow-general-comment",
    title: "Permitir comentário geral",
    description: "Mostra ao avaliador, ao concluir, um campo opcional para comentar o projeto",
    settingKey: "evaluation.allowGeneralComment",
    defaultValue: true,
    controlType: "toggle"
  }]
}, {
  id: "submission",
  title: "Submissão de Avaliações",
  description: "Controle como as avaliações podem ser enviadas e editadas",
  icon: RiSendPlaneLine,
  options: [{
    id: "submission-mode",
    title: "Modo de submissão",
    description: "Define se avaliações podem ser editadas após o envio",
    settingKey: "submission.mode",
    defaultValue: "singleWithRevision",
    controlType: "select",
    selectOptions: [{
      value: "single",
      label: "Única",
      description: "Não pode editar depois"
    }, {
      value: "singleWithRevision",
      label: "Única com revisão",
      description: "Pode editar até o fim do evento"
    }, {
      value: "multiple",
      label: "Múltiplas",
      description: "Permite reavaliações"
    }]
  }, {
    id: "allow-submission-after-event",
    title: "Permitir envio após o fim do evento",
    description: "Permite que avaliadores enviem avaliações mesmo após o evento terminar (não contará para nota do projeto)",
    settingKey: "submission.allowSubmissionAfterEvent",
    defaultValue: false,
    controlType: "toggle"
  }, {
    id: "confirmation-message",
    title: "Mensagem de confirmação",
    description: "Mensagem personalizada exibida após o envio da avaliação",
    settingKey: "submission.confirmationMessage",
    defaultValue: "",
    controlType: "message"
  }]
}, {
  id: "reports",
  title: "Relatórios e Consolidação",
  description: "Configure como os resultados serão agregados e apresentados",
  icon: RiFileChartLine,
  options: [{
    id: "include-comments",
    title: "Incluir comentários",
    description: "Exibe comentários e justificativas dos avaliadores nos relatórios",
    settingKey: "reports.includeComments",
    defaultValue: true,
    controlType: "toggle"
  }, {
    id: "aggregation-method",
    title: "Método de agregação",
    description: "Como combinar notas quando há múltiplos avaliadores para o mesmo projeto",
    settingKey: "reports.aggregationMethod",
    defaultValue: "mean",
    controlType: "select",
    selectOptions: [{
      value: "mean",
      label: "Média aritmética",
      description: "Soma dividida pela quantidade"
    }, {
      value: "median",
      label: "Mediana",
      description: "Valor do meio, ignora extremos"
    }, {
      value: "trimmedMean",
      label: "Média aparada",
      description: "Remove 10% maior/menor"
    }, {
      value: "weightedMean",
      label: "Média ponderada",
      description: "Avaliadores com pesos diferentes"
    }]
  }, {
    id: "show-score-breakdown",
    title: "Mostrar detalhamento por critério",
    description: "Exibe pontuação separada por seção/critério no relatório",
    settingKey: "reports.showScoreBreakdownByCriteria",
    defaultValue: true,
    controlType: "toggle"
  }, {
    id: "generate-comparative-charts",
    title: "Gerar gráficos comparativos",
    description: "Cria visualizações comparando projetos e avaliadores",
    settingKey: "reports.generateComparativeCharts",
    defaultValue: true,
    controlType: "toggle"
  }]
}, {
  id: "notifications",
  title: "Notificações",
  description: "Gerencie alertas sobre atividades de avaliação",
  icon: RiNotificationLine,
  options: [{
    id: "notify-on-submission",
    title: "Notificar ao receber avaliação",
    description: "Envia notificação quando um avaliador submete o formulário",
    settingKey: "notifications.notifyOnSubmission",
    defaultValue: true,
    controlType: "toggle"
  }, {
    id: "notify-on-below-average",
    title: "Notificar em caso de nota abaixo da média",
    description: "Alerta quando uma nota abaixo da média definida é atribuída",
    settingKey: "notifications.notifyOnBelowAverage",
    defaultValue: false,
    controlType: "toggle",
    showWhen: {
      settingKey: "evaluation.setAverageScore",
      value: true
    }
  }, {
    id: "notification-channel",
    title: "Canal de notificação",
    description: "Como você deseja receber as notificações",
    settingKey: "notifications.channel",
    defaultValue: "inApp",
    controlType: "select",
    selectOptions: [{
      value: "inApp",
      label: "Apenas no aplicativo"
    }, {
      value: "email",
      label: "Apenas por e-mail"
    }, {
      value: "both",
      label: "Aplicativo e e-mail"
    }]
  }]
}];

// Obter valor de uma configuração usando chave aninhada
export function getNestedValue(obj: any, path: string): any {
  return path.split(".").reduce((current, key) => current?.[key], obj);
}

// Definir valor de uma configuração usando chave aninhada
export function setNestedValue(obj: any, path: string, value: any): void {
  const keys = path.split(".");
  const lastKey = keys.pop()!;
  const target = keys.reduce((current, key) => {
    if (!(key in current)) current[key] = {};
    return current[key];
  }, obj);
  target[lastKey] = value;
}

// Validar se configurações atendem às dependências
export function shouldShowOption(option: SettingOption, currentSettings: FormSettings): boolean {
  if (!option.showWhen) return true;
  const matches = (settingKey: string, expectedValue: unknown) => {
    const actualValue = getNestedValue(currentSettings, settingKey);
    return Array.isArray(expectedValue) ? expectedValue.includes(actualValue) : actualValue === expectedValue;
  };
  if (matches(option.showWhen.settingKey, option.showWhen.value)) return true;
  return (option.showWhen.anyOf ?? []).some((condition) => matches(condition.settingKey, condition.value));
}