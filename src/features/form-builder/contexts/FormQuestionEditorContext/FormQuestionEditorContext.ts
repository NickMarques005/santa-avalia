import { createContext } from "react";
import { FormQuestionEditorActions } from "./types";

export const FormQuestionEditorContext = createContext<FormQuestionEditorActions | null>(null);
