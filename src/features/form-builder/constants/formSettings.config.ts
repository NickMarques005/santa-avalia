// formSettings.config.ts
import { FormSettings, SettingOption, SettingSection } from "@/features/form/types/form-settings.types";
import { formVisibilityOptions } from "@/features/form/constants/formVisibility.constants";

/**
 * Configuração completa de todas as seções do formulário
 */
import { RiGlobalLine, RiStarLine, RiUserLine } from "react-icons/ri";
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
    description: "Escala da nota do formulário — calculada ou dada pelo avaliador (ex: 10, 100)",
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
    // Vale para qualquer nota: a calculada (pontuação) ou a digitada pelo avaliador (nota final manual).
    showWhen: {
      settingKey: "evaluation.scoringMode",
      value: ["enabled"],
      anyOf: [{ settingKey: "evaluation.requireManualFinalGrade", value: true }]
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
}];

type NestedObject = Record<string, unknown>;

// Obter valor de uma configuração usando chave aninhada
export function getNestedValue(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((current, key) => (current as NestedObject | undefined)?.[key], obj);
}

// Definir valor de uma configuração usando chave aninhada
export function setNestedValue(obj: NestedObject, path: string, value: unknown): void {
  const keys = path.split(".");
  const lastKey = keys.pop()!;
  const target = keys.reduce<NestedObject>((current, key) => {
    if (!(key in current)) current[key] = {};
    return current[key] as NestedObject;
  }, obj);
  target[lastKey] = value;
}

const findOptionBySettingKey = (settingKey: string): SettingOption | undefined =>
  FORM_SETTINGS_CONFIG.flatMap((section) => section.options).find(
    (option) => option.settingKey === settingKey || option.metaSettingKey === settingKey,
  );

// Validar se configurações atendem às dependências. Em cascata: depender de uma opção que está escondida não conta
// (ex.: "Exigir justificativa" depende de "Definir nota média", que some quando o formulário não tem nota).
export function shouldShowOption(option: SettingOption, currentSettings: FormSettings): boolean {
  if (!option.showWhen) return true;
  const holds = (settingKey: string, expectedValue: unknown) => {
    const actualValue = getNestedValue(currentSettings, settingKey);
    const matches = Array.isArray(expectedValue) ? expectedValue.includes(actualValue) : actualValue === expectedValue;
    if (!matches) return false;
    const parent = findOptionBySettingKey(settingKey);
    return !parent || parent === option || shouldShowOption(parent, currentSettings);
  };
  if (holds(option.showWhen.settingKey, option.showWhen.value)) return true;
  return (option.showWhen.anyOf ?? []).some((condition) => holds(condition.settingKey, condition.value));
}