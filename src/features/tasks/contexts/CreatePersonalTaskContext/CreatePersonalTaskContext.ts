import { createContext } from "react";
import { CreatePersonalTaskContextValue } from "./types";

export const CreatePersonalTaskContext =
  createContext<CreatePersonalTaskContextValue | null>(null);
