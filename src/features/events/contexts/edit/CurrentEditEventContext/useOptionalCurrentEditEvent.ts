import { useContext } from "react";
import { CurrentEditEventContext } from "./CurrentEditEventContext";

// Variante que não lança fora do provider (retorna null). Para componentes
// reutilizados também em contextos sem evento, ex.: edição de templates.
export const useOptionalCurrentEditEvent = () => useContext(CurrentEditEventContext);
