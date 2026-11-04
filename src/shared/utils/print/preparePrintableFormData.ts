import type { Form } from "@/features/form/types/form.types";
import type {
  FormContent,
  FormQuestion,
  FormTitleDescription,
  FormImage,
  FormVideo,
} from "@/features/form/types/form-content.types";
import {
  FormPrintOptions,
  PrintableForm,
  PrintableFormMetadata,
  PrintableSection,
  PrintableContent,
  PrintableQuestion,
  PrintableTitleDescription,
  PrintableImage,
  NON_PRINTABLE_QUESTION_TYPES,
} from "@/features/form/types/form-print.types";

// Prepara os dados do formulário para impressão
// Remove tipos não imprimíveis, normaliza estruturas, calcula numeração
export function preparePrintableData(
  form: Form,
  options: FormPrintOptions
): PrintableForm {
  // Prepara metadados
  const metadata: PrintableFormMetadata = {
    title: form.title,
    generatedAt: new Date().toLocaleString("pt-BR", {
      dateStyle: "long",
      timeStyle: "short",
    }),
    formId: form.id,
    formType: form.type,
    totalSections: form.sections.length,
    totalQuestions: 0, // Será calculado abaixo
    eventId: form.eventId,
    projectId: form.projectId,
  };

  // Prepara seções
  const sections = form.sections
    .sort((a, b) => a.order - b.order)
    .map((section) => preparePrintableSection(section, options));

  // Calcula total de questões
  metadata.totalQuestions = sections.reduce(
    (total, section) =>
      total + section.content.filter((c) => "questionType" in c).length,
    0
  );

  // Calcula numeração global ou por seção
  applyQuestionNumbering(sections, options);

  return {
    metadata,
    header: form.header,
    sections,
  };
}

// Prepara uma seção para impressão
function preparePrintableSection(
  section: Form["sections"][0],
  options: FormPrintOptions
): PrintableSection {
  const content = section.content
    .sort((a, b) => a.order - b.order)
    .map((item) => preparePrintableContent(item, options))
    .filter((item): item is PrintableContent => item !== null);

  return {
    id: section.id,
    title: options.includeSectionTitles ? section.title : undefined,
    description: options.includeDescriptions ? section.description : undefined,
    order: section.order,
    content,
  };
}

// Prepara um item de conteúdo para impressão
function preparePrintableContent(
  content: FormContent,
  options: FormPrintOptions
): PrintableContent | null {
  switch (content.type) {
    case "question":
      return preparePrintableQuestion(content as FormQuestion, options);
    case "title-description":
      return preparePrintableTitleDescription(
        content as FormTitleDescription,
        options
      );
    case "image":
      return preparePrintableImage(content as FormImage, options);
    case "video":
      return preparePrintableVideo(content as FormVideo, options);
    default:
      return null;
  }
}

// Prepara uma questão para impressão
function preparePrintableQuestion(
  question: FormQuestion,
  options: FormPrintOptions
): PrintableQuestion | null {
  // Remove tipos não imprimíveis
  if (NON_PRINTABLE_QUESTION_TYPES.includes(question.questionType)) {
    return null;
  }

  const printable: PrintableQuestion = {
    id: question.id,
    questionType: question.questionType,
    question: question.question,
    description: options.includeDescriptions ? question.description : undefined,
    isRequired: question.isRequired,
    order: question.order,
  };

  // Adiciona configs específicas por tipo
  switch (question.questionType) {
    case "multiple_choice":
    case "checkboxes":
    case "dropdown":
      if ("options" in question && question.options) {
        printable.options = question.options.map((opt) => ({
          id: opt.id,
          label: opt.label,
          imageUrl: options.includeImages ? opt.imageUrl : undefined,
        }));
      }
      break;

    case "linear_scale":
    case "rating":
      if ("scale" in question && question.scale) {
        printable.scale = {
          min: "min" in question.scale ? question.scale.min : 1,
          max: question.scale.max,
          minLabel:
            "minLabel" in question.scale ? question.scale.minLabel : undefined,
          maxLabel:
            "maxLabel" in question.scale ? question.scale.maxLabel : undefined,
        };
      }
      break;

    case "multiple_choice_grid":
    case "checkbox_grid":
      if ("grid" in question && question.grid) {
        printable.grid = {
          rows: [...question.grid.rows],
          cols: [...question.grid.cols],
        };
      }
      break;
  }

  // Adiciona imagem inline se existir
  if (
    options.includeImages &&
    question.hasInlineImage &&
    question.inlineImage
  ) {
    printable.hasInlineImage = true;
    printable.inlineImageUrl = question.inlineImage.url;
    printable.inlineImageCaption = question.inlineImage.caption;
  }

  return printable;
}

/**
 * Prepara título/descrição para impressão
 */
function preparePrintableTitleDescription(
  item: FormTitleDescription,
  options: FormPrintOptions
): PrintableTitleDescription {
  return {
    id: item.id,
    type: "title-description",
    title: item.title,
    description: options.includeDescriptions ? item.description : undefined,
    order: item.order,
  };
}

// Vídeo não imprime: sai como um bloco de texto avisando que ele só toca no formulário online
function preparePrintableVideo(
  item: FormVideo,
  options: FormPrintOptions
): PrintableTitleDescription {
  const note = "Vídeo disponível apenas no formulário online.";
  return {
    id: item.id,
    type: "title-description",
    title: item.title || "Vídeo",
    description: options.includeDescriptions && item.description ? `${item.description}\n${note}` : note,
    order: item.order,
  };
}

// Prepara imagem para impressão
function preparePrintableImage(
  item: FormImage,
  options: FormPrintOptions
): PrintableImage | null {
  if (!options.includeImages) {
    return null;
  }

  return {
    id: item.id,
    type: "image",
    title: item.title,
    description: options.includeDescriptions ? item.description : undefined,
    imageUrl: item.image?.url,
    caption: item.caption,
    order: item.order,
  };
}

// Aplica numeração às questões
function applyQuestionNumbering(
  sections: PrintableSection[],
  options: FormPrintOptions
): void {
  if (!options.showQuestionNumbers) {
    return;
  }

  let globalQuestionNumber = 1;

  sections.forEach((section) => {
    let sectionQuestionNumber = 1;

    section.content.forEach((content) => {
      if ("questionType" in content) {
        const question = content as PrintableQuestion;
        const number = options.restartNumberingPerSection
          ? sectionQuestionNumber
          : globalQuestionNumber;

        question.displayNumber = formatQuestionNumber(
          number,
          options.numberingStyle
        );

        sectionQuestionNumber++;
        globalQuestionNumber++;
      }
    });
  });
}

// Formata número da questão de acordo com o estilo
function formatQuestionNumber(
  num: number,
  style: FormPrintOptions["numberingStyle"]
): string {
  switch (style) {
    case "alphabetic":
      return toAlphabetic(num);
    case "roman":
      return toRoman(num);
    case "numeric":
    default:
      return num.toString();
  }
}

// Converte número para alfabético (a, b, c, ..., z, aa, ab, ...)
function toAlphabetic(num: number): string {
  let result = "";
  while (num > 0) {
    const remainder = (num - 1) % 26;
    result = String.fromCharCode(97 + remainder) + result;
    num = Math.floor((num - 1) / 26);
  }
  return result;
}

// Converte número para romano (i, ii, iii, iv, v, ...)
function toRoman(num: number): string {
  const romanNumerals: [number, string][] = [
    [1000, "m"],
    [900, "cm"],
    [500, "d"],
    [400, "cd"],
    [100, "c"],
    [90, "xc"],
    [50, "l"],
    [40, "xl"],
    [10, "x"],
    [9, "ix"],
    [5, "v"],
    [4, "iv"],
    [1, "i"],
  ];

  let result = "";
  for (const [value, numeral] of romanNumerals) {
    while (num >= value) {
      result += numeral;
      num -= value;
    }
  }
  return result;
}

// Helper: Calcula estatísticas do formulário preparado
export function getPrintableFormStats(printable: PrintableForm) {
  let totalQuestions = 0;
  let totalTitleDescriptions = 0;
  let totalImages = 0;
  let requiredQuestions = 0;

  printable.sections.forEach((section) => {
    section.content.forEach((content) => {
      if ("questionType" in content) {
        totalQuestions++;
        if (content.isRequired) requiredQuestions++;
      } else if (content.type === "title-description") {
        totalTitleDescriptions++;
      } else if (content.type === "image") {
        totalImages++;
      }
    });
  });

  return {
    totalSections: printable.sections.length,
    totalQuestions,
    requiredQuestions,
    totalTitleDescriptions,
    totalImages,
    totalContent: totalQuestions + totalTitleDescriptions + totalImages,
  };
}
