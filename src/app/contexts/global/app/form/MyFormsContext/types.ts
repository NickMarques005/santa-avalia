import { Form } from "@/shared/types/features/form/form.types";

export interface MyFormsState {
  forms: Form[];
  loading: boolean;
}

export interface MyFormsContextType {
  forms: Form[];
  loading: boolean;
  addForm: (form: Form) => void;
  updateForm: (form: Form) => void;
  removeForm: (formId: string) => void;
  setForms: (forms: Form[]) => void;
  clearForms: () => void;
}

export type MyFormsAction =
  | { type: "ADD_FORM"; payload: Form }
  | { type: "UPDATE_FORM"; payload: Form }
  | { type: "REMOVE_FORM"; payload: string }
  | { type: "SET_FORMS"; payload: Form[] }
  | { type: "CLEAR_FORMS" }
  | { type: "SET_LOADING"; payload: boolean };
