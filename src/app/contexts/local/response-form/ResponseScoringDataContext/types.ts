import { ReactNode } from "react";
import { FormScoringData, QuestionScoringData } from "@/features/form/types/form.response.types";

export interface ResponseScoringDataContextValue {
  scoringData: FormScoringData;
  updateScoringData: (questionId: string, data: QuestionScoringData | null) => void;
  clearScoringData: () => void;
}

export interface ResponseScoringDataProviderProps {
  children: ReactNode;
  initialScoringData?: FormScoringData;
}