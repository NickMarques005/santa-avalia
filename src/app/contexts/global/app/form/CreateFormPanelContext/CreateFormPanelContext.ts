import { createContext } from "react";
import { CreateFormPanelContextValue } from "./types";

export const CreateFormPanelContext =
  createContext<CreateFormPanelContextValue | null>(null);
