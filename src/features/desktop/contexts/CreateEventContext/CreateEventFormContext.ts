import { createContext } from "react";
import { CreateEventFormContextValue } from "./types";

export const CreateEventFormContext = createContext<CreateEventFormContextValue | null>(null);