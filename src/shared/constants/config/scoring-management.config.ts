import { SectionControl } from "@/shared/types/ui/control.types";
import { IconType } from "react-icons";
import {
  TbAdjustments,
  TbChartBar,
  TbEqual,
  TbStars,
  TbToggleLeft,
} from "react-icons/tb";

export interface ScoringManagementSection {
  id: string;
  title: string;
  icon: IconType;
  iconColor?: string;
  iconSize?: number;
  showWhen?: {
    condition: "scoring.enabled" | "always";
    value?: boolean;
  };
  controls: SectionControl[];
}

export const SCORING_MANAGEMENT_CONFIG: ScoringManagementSection[] = [
  {
    id: "toggle-scoring",
    title: "Sistema de pontuação",
    icon: TbToggleLeft,
    showWhen: {
      condition: "always",
    },
    controls: [
      {
        id: "scoring-toggle",
        controlType: "toggle",
        settingKey: "scoring.enabled",
        themeClassName: "theme-toggle-focus",
        label: "Ativar sistema de pontuação",
        description: "Permite atribuir pesos e calcular notas automaticamente",
        useGradient: true,
      },
    ],
  },
  {
    id: "max-score",
    title: "Escala de pontuação",
    icon: TbStars,
    showWhen: {
      condition: "scoring.enabled",
      value: true,
    },
    controls: [
      {
        id: "max-score-input",
        controlType: "number",
        settingKey: "scoring.maxScore",
        label: "Nota máxima do formulário",
        themeClassName: "theme-input-focus",
        helpText:
          "Define a pontuação máxima que pode ser obtida no formulário (ex: 10, 100)",
        validation: {
          min: 1,
          max: 1000,
          step: 0.1,
        },
      },
    ],
  },
  {
    id: "auto-distribute",
    title: "Distribuição de pesos",
    icon: TbEqual,
    showWhen: {
      condition: "scoring.enabled",
      value: true,
    },
    controls: [
      {
        id: "auto-distribute-checkbox",
        controlType: "checkbox",
        settingKey: "scoring.autoDistribute",
        label: "Distribuir pesos automaticamente",
        themeClassName: "theme-choice-container",
        selectedThemeClassName: "theme-choice-selected",
        helpText:
          "Quando ativado, distribui pesos igualmente entre seções e questões",
      },
      {
        id: "distribution-actions",
        controlType: "actions",
        themeClassName: "theme-secondary-btn",
        actions: [
          {
            id: "distribute-all",
            label: "Distribuir tudo igualmente",
            icon: TbEqual,
            actionKey: "distributeAll",
          },
          {
            id: "normalize-weights",
            label: "Normalizar pesos (100%)",
            icon: TbAdjustments,
            actionKey: "normalizeWeights",
          },
        ],
      },
    ],
  },
  {
    id: "summary",
    title: "Resumo",
    icon: TbChartBar,
    showWhen: {
      condition: "scoring.enabled",
      value: true,
    },
    controls: [
      {
        id: "stats-grid",
        controlType: "stats",
        stats: [
          {
            id: "sections-stat",
            label: "Seções com peso",
            valueKey: "sectionsWithWeight",
            format: "fraction",
          },
          {
            id: "questions-stat",
            label: "Questões com peso",
            valueKey: "questionsWithWeight",
            format: "fraction",
          },
          {
            id: "total-points-stat",
            label: "Total de pontos",
            valueKey: "totalPoints",
            format: "decimal",
            showWarning: true,
            warningCondition: "totalPoints !== maxScore",
          },
        ],
      },
      {
        id: "validation-messages",
        controlType: "validation",
        showErrors: true,
        showWarnings: true,
      },
    ],
  },
];
