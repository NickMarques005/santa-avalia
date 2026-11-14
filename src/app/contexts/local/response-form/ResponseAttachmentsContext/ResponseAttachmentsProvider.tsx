import React, { useCallback, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { ResponseAttachmentsContext } from "./ResponseAttachmentsContext";
import { ResponseAttachmentsContextValue, ResponseAttachmentsProviderProps } from "./types";
import { useRequestFileMutation } from "@/resources/api/useRequestFileMutation";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { makeRequest } from "@/resources/api/MakeRequest";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { EvaluationAttachment } from "@/features/evaluations/types/evaluation.types";
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import { evaluationDetailKey } from "@/features/evaluations/services/evaluationQueryKeys";

interface UploadVars {
  questionId: string;
  file: File;
}

interface AttachmentUrl {
  url: string;
  name: string;
  mimeType: string;
  inline: boolean;
}

/** Os anexos moram no bundle do detalhe (cache do React Query): enviar/remover atualiza o cache, sem estado paralelo. */
export const ResponseAttachmentsProvider: React.FC<ResponseAttachmentsProviderProps> = ({
  evaluationId,
  attachments,
  keepOnRemove = false,
  children,
}) => {
  const queryClient = useQueryClient();

  const patchAttachments = useCallback(
    (update: (current: EvaluationAttachment[]) => EvaluationAttachment[]) => {
      queryClient.setQueryData<Response<EvaluationDetailBundle> | undefined>([...evaluationDetailKey(evaluationId)], (cached) =>
        cached?.data
          ? {
              ...cached,
              data: {
                ...cached.data,
                evaluation: { ...cached.data.evaluation, attachments: update(cached.data.evaluation.attachments ?? []) },
              },
            }
          : cached,
      );
    },
    [queryClient, evaluationId],
  );

  // Sem retry: o upload não é idempotente (cada tentativa registraria um anexo).
  const uploadMutation = useRequestFileMutation<Response<EvaluationAttachment>, DefaultRequestError, UploadVars>({
    requestConfig: ({ questionId, file }) => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("questionId", questionId);
      return { endpoint: EVALUATION_ENDPOINTS.ATTACHMENTS(evaluationId), method: "POST", body: formData };
    },
    retry: false,
  });
  const { mutateAsync: uploadAsync } = uploadMutation;

  const removeMutation = useRequestMutation<Response<unknown>, DefaultRequestError, string>({
    requestConfig: (attachmentId) => ({
      endpoint: EVALUATION_ENDPOINTS.ATTACHMENT(evaluationId, attachmentId),
      method: "DELETE",
    }),
    retry: false,
  });
  const { mutateAsync: removeAsync } = removeMutation;

  const upload = useCallback<ResponseAttachmentsContextValue["upload"]>(
    async (questionId, file) => {
      const response = await uploadAsync({ questionId, file });
      const attachment = response.data as EvaluationAttachment;
      patchAttachments((current) => [...current, attachment]);
      return attachment;
    },
    [uploadAsync, patchAttachments],
  );

  const remove = useCallback<ResponseAttachmentsContextValue["remove"]>(
    async (attachmentId) => {
      // Revisão: a resposta só deixa de apontar para o arquivo; o novo envio poda o que ficou sem referência.
      if (keepOnRemove) return;
      await removeAsync(attachmentId);
      patchAttachments((current) => current.filter((item) => item.id !== attachmentId));
    },
    [removeAsync, patchAttachments, keepOnRemove],
  );

  const open = useCallback<ResponseAttachmentsContextValue["open"]>(
    async (attachment) => {
      const isImage = attachment.mimeType.startsWith("image/");
      const response = await makeRequest<Response<AttachmentUrl>>({
        endpoint: EVALUATION_ENDPOINTS.ATTACHMENT_URL(evaluationId, attachment.id),
        queryParams: isImage ? { inline: "1" } : undefined,
      });
      const target = response.data;
      if (!target) return;
      if (target.inline) {
        window.open(target.url, "_blank", "noopener,noreferrer");
        return;
      }
      // Content-Disposition: attachment ⇒ o navegador baixa e a página continua onde está.
      const link = document.createElement("a");
      link.href = target.url;
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();
    },
    [evaluationId],
  );

  const value = useMemo<ResponseAttachmentsContextValue>(
    () => ({ attachments, upload, remove, open }),
    [attachments, upload, remove, open],
  );

  return <ResponseAttachmentsContext.Provider value={value}>{children}</ResponseAttachmentsContext.Provider>;
};
