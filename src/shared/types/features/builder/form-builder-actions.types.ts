// form-builder-actions.types.ts

import { IconType } from "react-icons";

// ações "genéricas" do builder (o seu dropdown)
export type FormBuilderActionType = "copy" | "trash" | "print" | "shortcuts" | "scoring";

// ações da toolbar
export type FormToolbarActionType = "addQuestion" | "importQuestions" | "addTitleDescription" | "addImage" | "addSection" | "search";
export interface FormToolbarAction {
  id: FormToolbarActionType;
  label: string;
  icon: IconType;
  description?: string;
  disabled?: boolean;
  show?: boolean;
}