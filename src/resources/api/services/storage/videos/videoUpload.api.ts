import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { makeRequest } from "@/resources/api/MakeRequest";
import { EVALUATION_ENDPOINTS, FORM_ENDPOINTS, MY_FORM_ENDPOINTS, PUBLIC_EVALUATION_ENDPOINTS, STORAGE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { VideoPlayback, VideoUploadInit, VideoUploadResult } from "@/shared/types/media/video.types";

export const useInitVideoUpload = () =>
  useRequestMutation<Response<VideoUploadInit>, DefaultRequestError, { mimeType: string; size: number }>({
    requestConfig: (data) => ({ endpoint: STORAGE_ENDPOINTS.VIDEO_INIT, method: "POST", data }),
    retry: false,
  });

export const useCompleteVideoUpload = () =>
  useRequestMutation<Response<VideoUploadResult>, DefaultRequestError, { videoId: string }>({
    requestConfig: (data) => ({ endpoint: STORAGE_ENDPOINTS.VIDEO_COMPLETE, method: "POST", data }),
    retry: false,
  });

/** De onde o vídeo é lido: define a rota (e a regra de acesso) da URL assinada de reprodução. */
export type VideoPlaybackSource =
  | { kind: "temp" } // recém-enviado no builder, ainda em santaavalia/temp/videos/
  | { kind: "event-form"; eventId: string; formId: string }
  | { kind: "single-form"; formId: string }
  | { kind: "evaluation"; evaluationId: string }
  | { kind: "external"; token: string; projectId: string; formId: string }; // avaliador externo (magic link)

const videoFileName = (videoId: string) => videoId.split("/").pop() ?? videoId;

export const fetchVideoPlayback = async (source: VideoPlaybackSource, videoId: string): Promise<VideoPlayback> => {
  const file = videoFileName(videoId);
  const request = (() => {
    switch (source.kind) {
      case "temp":
        return { endpoint: STORAGE_ENDPOINTS.VIDEO_PREVIEW_URL, queryParams: { videoId } };
      case "event-form":
        return { endpoint: FORM_ENDPOINTS.VIDEO_URL(source.eventId, source.formId, file) };
      case "single-form":
        return { endpoint: MY_FORM_ENDPOINTS.VIDEO_URL(source.formId, file) };
      case "evaluation":
        return { endpoint: EVALUATION_ENDPOINTS.FORM_VIDEO_URL(source.evaluationId, file) };
      case "external":
        return { endpoint: PUBLIC_EVALUATION_ENDPOINTS.FORM_VIDEO_URL(source.token, source.projectId, source.formId, file) };
    }
  })();
  const response = await makeRequest<Response<VideoPlayback>>({ ...request, method: "GET" });
  if (!response.data) throw new Error("Não foi possível carregar o vídeo.");
  return response.data;
};
