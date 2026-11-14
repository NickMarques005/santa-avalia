import { ReactNode } from "react";
import { EvaluationAttachment } from "@/features/evaluations/types/evaluation.types";

export interface ResponseAttachmentsContextValue {
  attachments: EvaluationAttachment[];
  /** Envia o arquivo (o servidor valida tipo, conteúdo, tamanho e antivírus) e devolve o anexo registrado. */
  upload: (questionId: string, file: File) => Promise<EvaluationAttachment>;
  /** Apaga o anexo no servidor (e o tira da resposta lá). */
  remove: (attachmentId: string) => Promise<void>;
  /** Imagem abre numa nova aba; PDF baixa. Sempre por URL assinada de 60 s pedida na hora do clique. */
  open: (attachment: EvaluationAttachment) => Promise<void>;
}

export interface ResponseAttachmentsProviderProps {
  evaluationId: string;
  attachments: EvaluationAttachment[];
  /** Revisão de avaliação enviada: remover não apaga no servidor (o novo envio poda o que ficar sem referência). */
  keepOnRemove?: boolean;
  children: ReactNode;
}
