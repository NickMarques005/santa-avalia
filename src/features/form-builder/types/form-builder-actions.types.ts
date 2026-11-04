// form-builder-actions.types.ts

import { IconType } from "react-icons";

// ações "genéricas" do builder (o seu dropdown) — inclui tanto as ações de
// dono quanto as ações de quem visualiza um form sem ser o dono
// (ViewFormStructure), pois ambas vivem no mesmo ActionDropdown do header.
export type FormBuilderActionType = "copy" | "trash" | "archive" | "print" | "export" | "shortcuts" | "scoring" | "weights-overview" | "share-link" | "versions" | "share" | "create-from-it" | "duplicate-form" | "create-template" | "theme" | "preview";

// ações da toolbar
export type FormToolbarActionType = "addQuestion" | "importQuestions" | "addTitleDescription" | "addImage" | "addVideo" | "addSection" | "search";
export interface FormToolbarAction {
  id: FormToolbarActionType;
  label: string;
  icon: IconType;
  description?: string;
  disabled?: boolean;
  show?: boolean;
}