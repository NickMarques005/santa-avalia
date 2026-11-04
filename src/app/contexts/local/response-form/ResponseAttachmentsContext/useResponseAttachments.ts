import { useContext } from "react";
import { ResponseAttachmentsContext } from "./ResponseAttachmentsContext";

/** `null` fora de uma avaliação real (prévia do builder, formulário de teste): o campo mostra o aviso em vez de enviar. */
export const useResponseAttachments = () => useContext(ResponseAttachmentsContext);
