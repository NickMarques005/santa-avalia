import {
  FormContent,
  isFormQuestion,
  isFormTitleDescription,
  isFormImage,
  isFormVideo,
} from "@/features/form/types/form-content.types";
import { BUILDER_TOOLBOX_FIELD_TOOLS } from "../../constants/toolbox.field-tools.options";
import { IconType } from "react-icons";
import { LuCircleHelp, LuFileQuestion, LuImage, LuVideo } from "react-icons/lu";
import { MdOutlineTitle } from "react-icons/md";

// Retorna o título de um item de conteúdo
export function getContentTitle(content: FormContent): string | undefined {
  if (isFormQuestion(content)) {
    return content.question;
  }
  if (isFormTitleDescription(content)) {
    return content.title;
  }
  if (isFormImage(content)) {
    return content.title;
  }
  if (isFormVideo(content)) {
    return content.title;
  }
  return undefined;
}

// Retorna a descrição de um item de conteúdo
export function getContentDescription(
  content: FormContent
): string | undefined {
  if (isFormQuestion(content)) {
    return content.description;
  }
  if (isFormTitleDescription(content)) {
    return content.description;
  }
  if (isFormImage(content)) {
    return content.description || content.caption;
  }
  if (isFormVideo(content)) {
    return content.description || content.video?.caption;
  }
  return undefined;
}

// Retorna o ícone apropriado para um item de conteúdo
export function getContentIcon(content: FormContent): IconType {
  // Se for questão, busca o ícone no registro
  if (isFormQuestion(content)) {
    const toolConfig = BUILDER_TOOLBOX_FIELD_TOOLS.find(
      (tool) => tool.type === content.questionType
    );
    return toolConfig?.icon || LuCircleHelp;
  }

  // Se for título/descrição
  if (isFormTitleDescription(content)) {
    return MdOutlineTitle;
  }

  // Se for imagem
  if (isFormImage(content)) {
    return LuImage;
  }

  // Se for vídeo
  if (isFormVideo(content)) {
    return LuVideo;
  }

  return LuFileQuestion;
}

// Retorna o label apropriado para um item de conteúdo
export function getContentLabel(content: FormContent): string {
  // Se for questão, busca o label no registro
  if (isFormQuestion(content)) {
    const toolConfig = BUILDER_TOOLBOX_FIELD_TOOLS.find(
      (tool) => tool.type === content.questionType
    );
    return toolConfig?.label || "Questão";
  }

  // Se for título/descrição
  if (isFormTitleDescription(content)) {
    return "Título e Descrição";
  }

  // Se for imagem
  if (isFormImage(content)) {
    return "Imagem";
  }

  // Se for vídeo
  if (isFormVideo(content)) {
    return "Vídeo";
  }

  return "Conteúdo";
}

// Verifica se uma questão é obrigatória
export function isQuestionRequired(content: FormContent): boolean {
  if (isFormQuestion(content)) {
    return content.isRequired || false;
  }
  return false;
}
