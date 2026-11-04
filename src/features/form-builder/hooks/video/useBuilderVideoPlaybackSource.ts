import { useCallback } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import type { VideoPlaybackSource } from "@/resources/api/services/storage/videos/videoUpload.api";

/**
 * De onde o builder toca um vídeo: o recém-enviado (ainda em `santaavalia/temp/`) por uma rota própria; o já salvo,
 * pela rota do formulário (evento ou biblioteca pessoal), que confere a leitura do form.
 */
export const useBuilderVideoPlaybackSource = () => {
  const formId = useFormBuilderStore((s) => s.formData?.id);
  const formType = useFormBuilderStore((s) => s.formData?.type);
  const eventId = useFormBuilderStore((s) => s.formData?.eventId);

  return useCallback(
    (videoId: string): VideoPlaybackSource | null => {
      if (videoId.startsWith("santaavalia/temp/")) return { kind: "temp" };
      if (!formId) return null;
      return formType === "event" && eventId ? { kind: "event-form", eventId, formId } : { kind: "single-form", formId };
    },
    [formId, formType, eventId],
  );
};
