import React from "react";
import type { InternalNavigationApi } from "./types";

export const InternalNavigationContext = React.createContext<
  // Contexto não aceita genérico: guarda a API apagada; o useInternalNavigation devolve com os tipos de quem chama.
  InternalNavigationApi | undefined
>(undefined);