import { FormattedEvaluation } from "@/shared/types/features/evaluation/evaluation.types";

export interface MyEvaluationsState {
  evaluations: FormattedEvaluation[];
  loading: boolean;
}

export interface MyEvaluationsContextType {
  myEvaluations: FormattedEvaluation[];
  loading: boolean;
  addEvaluation: (evaluation: FormattedEvaluation) => void;
  updateEvaluation: (evaluation: FormattedEvaluation) => void;
  removeEvaluation: (evaluationId: string) => void;
  clearEvaluations: () => void;
}

export type MyEvaluationsAction =
  | { type: "ADD_EVALUATION"; payload: FormattedEvaluation }
  | { type: "UPDATE_EVALUATION"; payload: FormattedEvaluation }
  | { type: "REMOVE_EVALUATION"; payload: string }
  | { type: "CLEAR_EVALUATIONS" }
  | { type: "SET_MULTIPLE_EVALUATIONS"; payload: FormattedEvaluation[] }
  | { type: "SET_LOADING"; payload: boolean };
