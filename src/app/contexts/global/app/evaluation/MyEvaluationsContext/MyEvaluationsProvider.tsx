import { useReducer, useEffect } from "react";
import { MyEvaluationsContext } from "./MyEvaluationsContext";
import { MyEvaluationsAction, MyEvaluationsState } from "./types";
import { FormattedEvaluation } from "@/shared/types/features/evaluation/evaluation.types";
import { mockMyEvaluations } from "@/shared/mocks/myEvaluationsMockData";

const initialState: MyEvaluationsState = {
  evaluations: [],
  loading: false,
};

const reducer = (state: MyEvaluationsState, action: MyEvaluationsAction): MyEvaluationsState => {
  switch (action.type) {
    case "ADD_EVALUATION":
      return { ...state, evaluations: [action.payload, ...state.evaluations] };
    case "UPDATE_EVALUATION":
      return {
        ...state,
        evaluations: state.evaluations.map(ev =>
          ev.id === action.payload.id ? action.payload : ev
        ),
      };
    case "REMOVE_EVALUATION":
      return {
        ...state,
        evaluations: state.evaluations.filter(ev => ev.id !== action.payload),
      };
    case "CLEAR_EVALUATIONS":
      return { ...state, evaluations: [] };
    case "SET_MULTIPLE_EVALUATIONS":
      return { ...state, evaluations: action.payload };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

export const MyEvaluationsProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Mock de dados ou chamada inicial
  useEffect(() => {
    dispatch({ type: "SET_MULTIPLE_EVALUATIONS", payload: mockMyEvaluations });
  }, []);

  const addEvaluation = (evaluation: FormattedEvaluation) => {
    dispatch({ type: "ADD_EVALUATION", payload: evaluation });
  };

  const updateEvaluation = (evaluation: FormattedEvaluation) => {
    dispatch({ type: "UPDATE_EVALUATION", payload: evaluation });
  };

  const removeEvaluation = (evaluationId: string) => {
    dispatch({ type: "REMOVE_EVALUATION", payload: evaluationId });
  };

  const clearEvaluations = () => {
    dispatch({ type: "CLEAR_EVALUATIONS" });
  };

  return (
    <MyEvaluationsContext.Provider
      value={{
        myEvaluations: state.evaluations,
        loading: state.loading,
        addEvaluation,
        updateEvaluation,
        removeEvaluation,
        clearEvaluations,
      }}
    >
      {children}
    </MyEvaluationsContext.Provider>
  );
};