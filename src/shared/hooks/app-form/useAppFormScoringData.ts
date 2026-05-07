import { useState, useCallback } from "react";
import {
  FormScoringData,
  QuestionScoringData,
} from "@/shared/types/features/form/form.response.types";

interface UseAppFormScoringDataOptions {
  initialScoringData?: FormScoringData;
}

export interface UseAppFormScoringDataReturn {
  scoringData: FormScoringData;
  updateScoringData: (questionId: string, data: QuestionScoringData | null) => void;
  clearScoringData: () => void;
  setScoringData: (data: FormScoringData) => void;
}

// Hook de gerenciamento de pontuações
export const useAppFormScoringData = (
  options: UseAppFormScoringDataOptions = {}
): UseAppFormScoringDataReturn => {
  const { initialScoringData = {} } = options;

  const [scoringData, setScoringData] = useState<FormScoringData>(initialScoringData);

  const updateScoringData = useCallback(
    (questionId: string, data: QuestionScoringData | null) => {
      setScoringData((prev) => {
        const newData = { ...prev };
        if (data === null) {
          delete newData[questionId];
        } else {
          newData[questionId] = data;
        }
        return newData;
      });
    },
    []
  );

  const clearScoringData = useCallback(() => {
    setScoringData({});
  }, []);

  return {
    scoringData,
    updateScoringData,
    clearScoringData,
    setScoringData,
  };
};