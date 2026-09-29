import { createContext } from "react";
import type { FormBuilderYjsContextValue } from "./types";

export const FormBuilderYjsContext = createContext<FormBuilderYjsContextValue | null>(null);
