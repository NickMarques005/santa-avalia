import { createContext } from "react";
import { CreateEventTaskContextValue } from "./types";

export const CreateEventTaskContext =
  createContext<CreateEventTaskContextValue | null>(null);
