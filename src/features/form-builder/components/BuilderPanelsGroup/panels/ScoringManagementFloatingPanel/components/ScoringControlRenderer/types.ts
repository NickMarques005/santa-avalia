import { SectionControl } from "@/shared/types/ui/control.types";

export interface ControlRendererProps {
  control: SectionControl;
  state: {
    scoringEnabled: boolean;
    localMaxScore: number;
    config: {
      maxScore?: number;
      autoDistribute: boolean;
    };
    stats: {
      totalSections: number;
      sectionsWithWeight: number;
      totalQuestions: number;
      questionsWithWeight: number;
      totalPoints: number;
      validation: {
        isValid: boolean;
        errors: string[];
        warnings: string[];
      };
    };
    gradient: string;
    checkboxColor: string;
  };
  handlers: {
    onToggleScoring: (checked: boolean) => void;
    onMaxScoreChange: (value: number) => void;
    onMaxScoreBlur: () => void;
    onToggleAutoDistribute: () => void;
    onDistributeAll: () => void;
    onNormalizeWeights: () => void;
  };
}