import { FormContent } from "@/shared/types/form/form-content.types";

// Helper para reordenar conteúdo
export const reorderContent = (content: FormContent[]): FormContent[] => {
  return content.map((item, index) => ({ ...item, order: index }));
};

/** Insere o item na posição do seu `order` e renumera o array. */
export const insertAtOrder = (
  content: FormContent[],
  newItem: FormContent
): FormContent[] => {
  const insertIndex = newItem.order;

  // Se order é maior ou igual ao tamanho, adiciona no final
  if (insertIndex >= content.length) {
    return reorderContent([...content, newItem]);
  }

  // Insere na posição especificada
  const updated = [
    ...content.slice(0, insertIndex),
    newItem,
    ...content.slice(insertIndex),
  ];

  return reorderContent(updated);
};

// Helper para inserir item após outro e reordenar
export const insertAfterItem = (
  content: FormContent[],
  afterItemId: string,
  newItem: FormContent
): FormContent[] => {
  const afterIndex = content.findIndex((c) => c.id === afterItemId);

  if (afterIndex === -1) {
    return reorderContent([...content, newItem]);
  }

  const newContent = [
    ...content.slice(0, afterIndex + 1),
    newItem,
    ...content.slice(afterIndex + 1),
  ];

  return reorderContent(newContent);
};