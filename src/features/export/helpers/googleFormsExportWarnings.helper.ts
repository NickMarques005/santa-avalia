import type { FormWithSections } from "@/features/form-builder/types/form-builder-import.types";
import { getSectionContent } from "@/features/form/types/form.types";
import { isFormImage, isFormQuestion } from "@/features/form/types/form-content.types";

/**
 * Prévia client-side de "isto será convertido/simplificado" mostrada antes
 * de confirmar a exportação pra Google Forms (RDN "Importacao e Exportacao
 * Google Forms" §6-C) — sem round-trip ao backend. Espelha as mesmas
 * categorias do mapeamento real (`mapFormToGoogleForm.helper.ts` no backend,
 * fonte de verdade), mas é uma heurística aproximada só pra UI: a conversão
 * de fato acontece no backend no momento do export.
 */
export function getGoogleFormsExportWarnings(form: FormWithSections): string[] {
  // Sempre presente: a API do Google Forms não tem nenhum request de
  // batchUpdate pra tema/cor (só updateFormInfo, updateSettings, createItem,
  // moveItem, deleteItem, updateItem) — o form sempre sai com o tema padrão
  // do Google, independente do conteúdo. O banner é diferente: sem campo de
  // capa na API, o backend o insere como o 1º imageItem do form (mesma regra
  // de `mapFormToGoogleForm.helper.ts`, fonte de verdade) — só vira warning
  // aqui se ele existir mas não tiver URL pública.
  const warnings: string[] = [
    "Cor do tema do formulário não é suportada pela API do Google Forms — o formulário será criado com o tema padrão",
  ];

  const bannerUrl = form.header?.bannerUrl;
  if (bannerUrl && !bannerUrl.startsWith("https://")) {
    warnings.push("Banner do formulário sem URL pública — não foi possível incluí-lo no Google Forms");
  }

  for (const section of form.sections) {
    for (const content of getSectionContent(section)) {
      if (isFormImage(content) && !content.image?.url?.startsWith("https://")) {
        warnings.push(`Imagem "${content.title || "sem título"}" sem URL pública será convertida em texto`);
        continue;
      }

      if (!isFormQuestion(content)) continue;

      if (content.weight?.enabled) {
        warnings.push(`Pontuação da pergunta "${content.question}" não será exportada`);
      }

      switch (content.questionType) {
        case "signature":
          warnings.push(`Pergunta "${content.question}" (assinatura) será convertida em texto`);
          break;
        case "file_upload":
          warnings.push(`Pergunta "${content.question}" (upload de arquivo) será convertida em texto`);
          break;
        case "rating":
          warnings.push(`Pergunta "${content.question}" (avaliação por estrelas) será convertida em escala linear`);
          break;
        case "email":
        case "number":
          warnings.push(
            `Pergunta "${content.question}" (${content.questionType === "email" ? "e-mail" : "número"}) será convertida em texto simples`,
          );
          break;
      }
    }
  }

  return warnings;
}
