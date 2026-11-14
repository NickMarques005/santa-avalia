import { useOutletContext } from "react-router-dom";

/** O que a moldura (TemplatesStructure) passa para as páginas de modelos via <Outlet context>. */
export interface TemplatesOutletContext {
  /** Busca do toolbar, já com debounce; zera ao trocar de aba. */
  search: string;
}

export const useTemplatesOutlet = () => useOutletContext<TemplatesOutletContext>();
