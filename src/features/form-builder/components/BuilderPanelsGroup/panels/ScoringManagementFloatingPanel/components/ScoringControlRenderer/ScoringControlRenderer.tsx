import { ControlValue } from "@/shared/components/controls/renderer/BaseControlRenderer/types";
import React, { useMemo } from "react";
import { ControlRendererProps } from "./types";
import { StatsControl } from "@/shared/types/ui/control.types";
import BaseControlRenderer from "@/shared/components/controls/renderer/BaseControlRenderer";
import { formatPoints } from "@/shared/utils/points/formatPoints";

const ScoringControlRenderer: React.FC<ControlRendererProps> = ({
  control,
  state,
  handlers,
}) => {
  // Prepara o valor baseado no tipo de controle
  const controlValue: ControlValue | undefined = useMemo(() => {
    switch (control.controlType) {
      case "toggle": {
        return {
          checked: state.scoringEnabled,
          gradient: state.gradient,
        };
      }

      case "number": {
        return {
          value: state.localMaxScore,
          onBlur: handlers.onMaxScoreBlur,
        };
      }

      case "checkbox": {
        return {
          checked: state.config.autoDistribute,
          checkboxColor: state.checkboxColor,
        };
      }

      case "stats": {
        const statsControl = control as StatsControl;
        const stats = statsControl.stats.map((stat) => {
          let value = "";
          const { stats: stateStats, config } = state;

          switch (stat.valueKey) {
            case "sectionsWithWeight":
              value = `${stateStats.sectionsWithWeight} / ${stateStats.totalSections}`;
              break;
            case "questionsWithWeight":
              value = `${stateStats.questionsWithWeight} / ${stateStats.totalQuestions}`;
              break;
            case "totalPoints":
              value = `${formatPoints(stateStats.totalPoints)} / ${formatPoints(config.maxScore ?? 0)}`;
              break;
          }

          // Avalia warning condition
          let showWarning = false;
          if (stat.showWarning && stat.warningCondition) {
            if (stat.warningCondition === "totalPoints !== maxScore") {
              showWarning =
                stateStats.totalPoints.toFixed(2) !==
                config.maxScore?.toFixed(2);
            }
          }

          return {
            id: stat.id,
            label: stat.label,
            value,
            showWarning,
          };
        });

        return { stats };
      }

      case "validation": {
        return {
          errors: state.stats.validation.errors,
          warnings: state.stats.validation.warnings,
        };
      }

      default:
        return undefined;
    }
  }, [control, state, handlers]);

  // Handler unificado de mudanças
  const handleChange = (value: ControlValue) => {
    switch (control.controlType) {
      case "toggle":
        if (value.checked !== undefined) {
          handlers.onToggleScoring(value.checked);
        }
        break;

      case "number":
        if (value.value !== undefined) {
          handlers.onMaxScoreChange(value.value);
        }
        break;

      case "checkbox":
        handlers.onToggleAutoDistribute();
        break;
    }
  };

  // Handler de ações
  const handleAction = (actionKey: string) => {
    const actionHandlers: Record<string, () => void> = {
      distributeAll: handlers.onDistributeAll,
      normalizeWeights: handlers.onNormalizeWeights,
    };

    actionHandlers[actionKey]?.();
  };

  return (
    <BaseControlRenderer
      control={control}
      value={controlValue}
      onChange={handleChange}
      onAction={handleAction}
    />
  );
};

export default ScoringControlRenderer;
