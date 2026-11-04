// form-content.types.ts
import { InlineImageData } from "@/shared/types/image/inline-image.types";
import { VideoData } from "@/shared/types/media/video.types";
import {
  FormImageFeature,
  FormQuestionFeature,
  FormTitleDescriptionFeature,
} from "./form-feature.types";
import { QuestionStructure } from "./form-question-config.types";

// Tipos de conteúdo que podem existir em uma seção
export type FormContentType = "question" | "title-description" | "image" | "video";

// Base para todos os items de conteúdo
export interface FormContentBase {
  id: string;
  order: number;
}

// Item de Título e descrição (não é titulo da seção)
export interface FormTitleDescription extends FormContentBase {
  type: "title-description";
  title: string;
  description?: string;
  activeFeatures: FormTitleDescriptionFeature[];
}

// Item de imagem
export interface FormImage extends FormContentBase {
  type: "image";
  title?: string;
  description?: string;
  image?: InlineImageData;
  caption?: string;
  activeFeatures: FormImageFeature[];
}

// Item de vídeo (arquivo privado no R2; `video` guarda só a referência — a reprodução usa URL assinada)
export interface FormVideo extends FormContentBase {
  type: "video";
  title?: string;
  description?: string;
  video?: VideoData;
  activeFeatures: FormImageFeature[];
}

// Item de questão
export type FormQuestion = FormContentBase & {
  type: "question";
  activeFeatures: FormQuestionFeature[];
} & QuestionStructure;

// União de todos os tipos de conteúdo
export type FormContent = FormQuestion | FormTitleDescription | FormImage | FormVideo;

/**
 * Type guards
 */
export function isFormQuestion(content: FormContent): content is FormQuestion {
  return content.type === "question";
}

export function isFormTitleDescription(
  content: FormContent,
): content is FormTitleDescription {
  return content.type === "title-description";
}

export function isFormImage(content: FormContent): content is FormImage {
  return content.type === "image";
}

export function isFormVideo(content: FormContent): content is FormVideo {
  return content.type === "video";
}

// Helper para ordenar conteúdo
export function sortFormContent(contents: FormContent[]): FormContent[] {
  return [...contents].sort((a, b) => a.order - b.order);
}

// Helper para reordenar após inserção/remoção
export function reorderFormContent(contents: FormContent[]): FormContent[] {
  return contents.map((content, index) => ({
    ...content,
    order: index,
  }));
}
