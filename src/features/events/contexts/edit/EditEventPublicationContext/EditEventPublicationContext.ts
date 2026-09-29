import { createContext } from "react";
import { EditEventPublicationContextValue } from "./types";

export const EditEventPublicationContext =
  createContext<EditEventPublicationContextValue | null>(null);
