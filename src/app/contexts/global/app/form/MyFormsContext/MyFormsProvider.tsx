import React, { useReducer, useEffect } from "react";
import { MyFormsContext } from "./MyFormsContext";
import { MyFormsAction, MyFormsState } from "./types";
import { Form } from "@/shared/types/features/form/form.types";
import { mockMyForms } from "@/shared/mocks/myFormsMockData";

const initialState: MyFormsState = {
  forms: [],
  loading: false,
};

const reducer = (state: MyFormsState, action: MyFormsAction): MyFormsState => {
  switch (action.type) {
    case "ADD_FORM":
      return { ...state, forms: [action.payload, ...state.forms] };
    case "UPDATE_FORM":
      return {
        ...state,
        forms: state.forms.map(f => (f.id === action.payload.id ? action.payload : f)),
      };
    case "REMOVE_FORM":
      return { ...state, forms: state.forms.filter(f => f.id !== action.payload) };
    case "SET_FORMS":
      return { ...state, forms: action.payload };
    case "CLEAR_FORMS":
      return { ...state, forms: [] };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

export const MyFormsProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    dispatch({ type: "SET_FORMS", payload: mockMyForms as Form[] });
  }, []);

  const addForm = (form: Form) => dispatch({ type: "ADD_FORM", payload: form });
  const updateForm = (form: Form) => dispatch({ type: "UPDATE_FORM", payload: form });
  const removeForm = (formId: string) => dispatch({ type: "REMOVE_FORM", payload: formId });
  const setForms = (forms: Form[]) => dispatch({ type: "SET_FORMS", payload: forms });
  const clearForms = () => dispatch({ type: "CLEAR_FORMS" });

  return (
    <MyFormsContext.Provider
      value={{
        forms: state.forms,
        loading: state.loading,
        addForm,
        updateForm,
        removeForm,
        setForms,
        clearForms,
      }}
    >
      {children}
    </MyFormsContext.Provider>
  );
};