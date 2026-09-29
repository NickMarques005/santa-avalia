import { nanoid } from "nanoid";
import type { StateCreator } from "zustand";
import type { FormBuilderStore, EditActions } from "../types";
import type { FormSection } from "@/features/form/types/form.types";
import type { FormContent } from "@/features/form/types/form-content.types";
import { createFormBuilderAction } from "@/features/form-builder/types/form-builder-history.types";
import { recordHistory } from "../middlewares/history.middleware";
import {
  syncContentAddedToYDoc,
  syncContentRemovedFromYDoc,
  syncSectionsAddedToYDoc,
  syncSectionsRemovedFromYDoc,
} from "../middlewares/yjsSync.middleware";
import { infoToastService } from "@/resources/toast/infoToastService";

// Mensagens de feedback rápido (copiar/recortar/colar/excluir) — sempre no
// formato "N <singular|plural>", refletindo a contagem real de itens afetados.
const itemsCountLabel = (count: number, singular: string, plural: string) =>
  `${count} ${count === 1 ? singular : plural}`;

// Ações de edição de itens do formulário
export const createEditActions: StateCreator<
  FormBuilderStore,
  [],
  [],
  EditActions
> = (set, get) => ({
  // Copiar/Recortar

  copy: () => {
    const { editSelection, ui } = get();
    // Se não há edit selection (multi/right-click), cai para a UI selection
    // (item selecionado com um único clique esquerdo) — mesmo fallback usado
    // por duplicateSelectedItem/deleteSelectedItem.
    const selectedItems =
      editSelection.selectedItems.length > 0
        ? editSelection.selectedItems
        : ui.selectedItem
          ? [ui.selectedItem]
          : [];

    if (selectedItems.length === 0) {
      console.warn("Nenhum item selecionado para copiar");
      return;
    }

    const sectionIds = selectedItems
      .filter((item) => item.type === "section")
      .map((item) => item.id);

    const contentIds = selectedItems
      .filter((item) => item.type !== "section")
      .map((item) => item.id);

    if (sectionIds.length > 0) {
      get().copyItemsToClipboard(sectionIds);
    } else if (contentIds.length > 0) {
      const firstItem = selectedItems[0];
      if (firstItem.sectionId) {
        get().copyItemsToClipboard(contentIds, firstItem.sectionId);
      }
    }

    infoToastService.show(
      itemsCountLabel(selectedItems.length, "item copiado", "itens copiados")
    );
    console.log(`Copiado ${selectedItems.length} item(s)`);
  },

  cut: () => {
    const { editSelection, ui } = get();
    // Mesmo fallback de copy(): sem edit selection, usa a UI selection.
    const selectedItems =
      editSelection.selectedItems.length > 0
        ? editSelection.selectedItems
        : ui.selectedItem
          ? [ui.selectedItem]
          : [];

    if (selectedItems.length === 0) {
      console.warn("Nenhum item selecionado para recortar");
      return;
    }

    const sectionIds = selectedItems
      .filter((item) => item.type === "section")
      .map((item) => item.id);

    const contentIds = selectedItems
      .filter((item) => item.type !== "section")
      .map((item) => item.id);

    if (sectionIds.length > 0) {
      get().cutItemsToClipboard(sectionIds);
    } else if (contentIds.length > 0) {
      const firstItem = selectedItems[0];
      if (firstItem.sectionId) {
        get().cutItemsToClipboard(contentIds, firstItem.sectionId);
      }
    }

    infoToastService.show(
      itemsCountLabel(selectedItems.length, "item recortado", "itens recortados")
    );
    console.log(`Recortado ${selectedItems.length} item(s)`);
  },

  // Paste genérico

  paste: (targetSectionId, position = "end") => {
    const { clipboard } = get();
    const { items, operation } = clipboard;

    if (items.length === 0) {
      console.warn("Clipboard vazio");
      return;
    }

    const hasSection = items.some((item) => item.type === "section");

    if (hasSection) {
      get().pasteSections(items, operation, position);
    } else if (targetSectionId) {
      get().pasteContents(items, targetSectionId, operation, position);
    } else {
      console.warn(
        "Clipboard contém conteúdos mas nenhuma seção alvo foi especificada"
      );
    }

    if (operation === "cut") {
      get().removeClipboardSourceItems();
    }

    get().clearClipboard();
  },

  // Paste de seções

  pasteSections: (items, operation, position) => {
    const { sections } = get().sections;

    const newSections: FormSection[] = items.map((item) => {
      const originalSection = item.data as FormSection;

      return {
        ...originalSection,
        id: nanoid(),
        title:
          operation === "copy"
            ? `${originalSection.title} (cópia)`
            : originalSection.title,
        content: originalSection.content.map((content) => ({
          ...content,
          id: nanoid(),
        })),
      };
    });

    let updatedSections: FormSection[];

    if (position === "start") {
      updatedSections = [...newSections, ...sections];
    } else {
      updatedSections = [...sections, ...newSections];
    }

    updatedSections = updatedSections.map((section, index) => ({
      ...section,
      order: index,
    }));

    get().setSections(updatedSections);

    syncSectionsAddedToYDoc(get(), newSections.map((s) => s.id));

    get().recordState(
      createFormBuilderAction(
        "paste.sections",
        { itemIds: newSections.map((s) => s.id) },
        `Colar ${newSections.length} seção(ões)`
      )
    );

    infoToastService.show(
      itemsCountLabel(newSections.length, "seção colada", "seções coladas")
    );
    console.log(`Colado ${newSections.length} seção(ões)`);
  },

  pasteSectionsAfter: (afterSectionId) => {
    const { clipboard } = get();
    const { items, operation } = clipboard;
    const { sections } = get().sections;

    if (items.length === 0) return;

    const afterIndex = sections.findIndex((s) => s.id === afterSectionId);
    if (afterIndex === -1) return;

    const newSections: FormSection[] = items.map((item) => {
      const originalSection = item.data as FormSection;
      return {
        ...originalSection,
        id: nanoid(),
        title:
          operation === "copy"
            ? `${originalSection.title} (cópia)`
            : originalSection.title,
        content: originalSection.content.map((content) => ({
          ...content,
          id: nanoid(),
        })),
      };
    });

    const updatedSections = [
      ...sections.slice(0, afterIndex + 1),
      ...newSections,
      ...sections.slice(afterIndex + 1),
    ].map((section, index) => ({ ...section, order: index }));

    get().setSections(updatedSections);

    syncSectionsAddedToYDoc(get(), newSections.map((s) => s.id));

    if (operation === "cut") {
      get().removeClipboardSourceItems();
    }

    get().clearClipboard();

    get().recordState(
      createFormBuilderAction(
        "paste.sections",
        { itemIds: newSections.map((s) => s.id) },
        "Colar seções após seção"
      )
    );

    infoToastService.show(
      itemsCountLabel(newSections.length, "seção colada", "seções coladas")
    );
  },

  pasteSectionsBefore: (beforeSectionId) => {
    const { clipboard } = get();
    const { items, operation } = clipboard;
    const { sections } = get().sections;

    if (items.length === 0) return;

    const beforeIndex = sections.findIndex((s) => s.id === beforeSectionId);
    if (beforeIndex === -1) return;

    const newSections: FormSection[] = items.map((item) => {
      const originalSection = item.data as FormSection;
      return {
        ...originalSection,
        id: nanoid(),
        title:
          operation === "copy"
            ? `${originalSection.title} (cópia)`
            : originalSection.title,
        content: originalSection.content.map((content) => ({
          ...content,
          id: nanoid(),
        })),
      };
    });

    const updatedSections = [
      ...sections.slice(0, beforeIndex),
      ...newSections,
      ...sections.slice(beforeIndex),
    ].map((section, index) => ({ ...section, order: index }));

    get().setSections(updatedSections);

    syncSectionsAddedToYDoc(get(), newSections.map((s) => s.id));

    if (operation === "cut") {
      get().removeClipboardSourceItems();
    }

    get().clearClipboard();

    get().recordState(
      createFormBuilderAction(
        "paste.sections",
        { itemIds: newSections.map((s) => s.id) },
        "Colar seções antes de seção"
      )
    );

    infoToastService.show(
      itemsCountLabel(newSections.length, "seção colada", "seções coladas")
    );
  },

  // Paste de conteúdo

  pasteContents: (items, targetSectionId, operation, position) => {
    const targetSection = get().sections.sections.find(
      (s) => s.id === targetSectionId
    );

    if (!targetSection) {
      console.warn(`Seção alvo não encontrada: ${targetSectionId}`);
      return;
    }

    const newContents: FormContent[] = items.map((item) => {
      const originalContent = item.data as FormContent;
      return {
        ...originalContent,
        id: nanoid(),
      };
    });

    let updatedContent: FormContent[];

    if (position === "start") {
      updatedContent = [...newContents, ...targetSection.content];
    } else {
      updatedContent = [...targetSection.content, ...newContents];
    }

    updatedContent = updatedContent.map((content, index) => ({
      ...content,
      order: index,
    }));

    const updatedSections = get().sections.sections.map((section) =>
      section.id === targetSectionId
        ? { ...section, content: updatedContent }
        : section
    );

    get().setSections(updatedSections);

    syncContentAddedToYDoc(get(), targetSectionId, newContents.map((c) => c.id));

    get().recordState(
      createFormBuilderAction(
        "paste.contents",
        {
          sectionId: targetSectionId,
          itemIds: newContents.map((c) => c.id),
        },
        `Colar ${newContents.length} item(s)`
      )
    );

    infoToastService.show(
      itemsCountLabel(newContents.length, "item colado", "itens colados")
    );
    console.log(
      `Colado ${newContents.length} item(s) na seção ${targetSectionId}`
    );
  },

  pasteAfterItem: (afterItemId, targetSectionId) => {
    const { clipboard } = get();
    const { items, operation } = clipboard;

    if (items.length === 0) return;

    const targetSection = get().sections.sections.find(
      (s) => s.id === targetSectionId
    );

    if (!targetSection) return;

    const afterIndex = targetSection.content.findIndex(
      (c) => c.id === afterItemId
    );

    if (afterIndex === -1) return;

    const newContents: FormContent[] = items.map((item) => {
      const originalContent = item.data as FormContent;
      return {
        ...originalContent,
        id: nanoid(),
      };
    });

    const updatedContent = [
      ...targetSection.content.slice(0, afterIndex + 1),
      ...newContents,
      ...targetSection.content.slice(afterIndex + 1),
    ].map((content, index) => ({ ...content, order: index }));

    const updatedSections = get().sections.sections.map((section) =>
      section.id === targetSectionId
        ? { ...section, content: updatedContent }
        : section
    );

    get().setSections(updatedSections);

    syncContentAddedToYDoc(get(), targetSectionId, newContents.map((c) => c.id));

    if (operation === "cut") {
      get().removeClipboardSourceItems();
    }

    get().clearClipboard();

    get().recordState(
      createFormBuilderAction(
        "content.paste",
        { sectionId: targetSectionId },
        "Colar após item"
      )
    );

    infoToastService.show(
      itemsCountLabel(newContents.length, "item colado", "itens colados")
    );
  },

  pasteBeforeItem: (beforeItemId, targetSectionId) => {
    const { clipboard } = get();
    const { items, operation } = clipboard;

    if (items.length === 0) return;

    const targetSection = get().sections.sections.find(
      (s) => s.id === targetSectionId
    );

    if (!targetSection) return;

    const beforeIndex = targetSection.content.findIndex(
      (c) => c.id === beforeItemId
    );

    if (beforeIndex === -1) return;

    const newContents: FormContent[] = items.map((item) => {
      const originalContent = item.data as FormContent;
      return {
        ...originalContent,
        id: nanoid(),
      };
    });

    const updatedContent = [
      ...targetSection.content.slice(0, beforeIndex),
      ...newContents,
      ...targetSection.content.slice(beforeIndex),
    ].map((content, index) => ({ ...content, order: index }));

    const updatedSections = get().sections.sections.map((section) =>
      section.id === targetSectionId
        ? { ...section, content: updatedContent }
        : section
    );

    get().setSections(updatedSections);

    syncContentAddedToYDoc(get(), targetSectionId, newContents.map((c) => c.id));

    if (operation === "cut") {
      get().removeClipboardSourceItems();
    }

    get().clearClipboard();

    get().recordState(
      createFormBuilderAction(
        "content.paste",
        { sectionId: targetSectionId },
        "Colar antes de item"
      )
    );

    infoToastService.show(
      itemsCountLabel(newContents.length, "item colado", "itens colados")
    );
  },

  // Helpers

  removeClipboardSourceItems: () => {
    const { clipboard } = get();
    const { items, sourceContext } = clipboard;

    if (items.length === 0) return;

    const hasSection = items.some((item) => item.type === "section");

    if (hasSection) {
      const sectionIdsToRemove = items.map((item) => item.id);
      const updatedSections = get().sections.sections.filter(
        (section) => !sectionIdsToRemove.includes(section.id)
      );
      get().setSections(updatedSections);
      syncSectionsRemovedFromYDoc(get(), sectionIdsToRemove);
    } else if (sourceContext?.sectionId) {
      const contentIdsToRemove = items.map((item) => item.id);
      const updatedSections = get().sections.sections.map((section) =>
        section.id === sourceContext.sectionId
          ? {
              ...section,
              content: section.content.filter(
                (c) => !contentIdsToRemove.includes(c.id)
              ),
            }
          : section
      );
      get().setSections(updatedSections);
      syncContentRemovedFromYDoc(get(), sourceContext.sectionId, contentIdsToRemove);
    }

    console.log(`Removido ${items.length} item(s) originais (cut)`);
  },

  // Outras ações de edição

  // Duplicar itens
  duplicate: () => {
    const { editSelection } = get();
    const { selectedItems } = editSelection;

    if (selectedItems.length === 0) {
      console.warn("Nenhum item selecionado para duplicar");
      return;
    }

    // Separa sections de contents
    const sectionItems = selectedItems.filter(
      (item) => item.type === "section"
    );
    const contentItems = selectedItems.filter(
      (item) => item.type !== "section"
    );

    const duplicatedSectionIds: string[] = [];
    const duplicatedContentIds: string[] = [];

    // Duplica sections (se houver) SEM gravar no histórico
    if (sectionItems.length > 0) {
      const sectionIds = sectionItems.map((item) => item.id);
      const newIds = get().duplicateMultipleSections(sectionIds, false);
      duplicatedSectionIds.push(...newIds);
    }

    // Duplica contents agrupados por sectionId (se houver) SEM gravar no histórico
    if (contentItems.length > 0) {
      // Agrupa contents por sectionId
      const contentsBySectionId = contentItems.reduce((acc, item) => {
        if (!item.sectionId) return acc;

        if (!acc[item.sectionId]) {
          acc[item.sectionId] = [];
        }
        acc[item.sectionId].push(item.id);

        return acc;
      }, {} as Record<string, string[]>);

      // Duplica contents de cada section
      Object.entries(contentsBySectionId).forEach(([sectionId, itemIds]) => {
        const newIds = get().duplicateMultipleContents(
          sectionId,
          itemIds,
          false
        );
        duplicatedContentIds.push(...newIds);
      });
    }

    // Registra UMA ÚNICA AÇÃO no histórico
    const totalDuplicated =
      duplicatedSectionIds.length + duplicatedContentIds.length;

    recordHistory(get(), "duplicate", [selectedItems], {
      sectionIds: duplicatedSectionIds,
      contentIds: duplicatedContentIds,
    });

    console.log(
      `Duplicado ${totalDuplicated} item(s) - Registrado como ação única no histórico`
    );
  },

  // Deletar itens selecionados
  deleteSelected: () => {
    const { editSelection } = get();
    const { selectedItems } = editSelection;

    if (selectedItems.length === 0) {
      console.warn("Nenhum item selecionado para deletar");
      return;
    }

    // Separa sections de contents
    const sectionItems = selectedItems.filter(
      (item) => item.type === "section"
    );
    const contentItems = selectedItems.filter(
      (item) => item.type !== "section"
    );

    const deletedSectionIds: string[] = [];
    const deletedContentIds: string[] = [];

    // Remove sections (se houver) SEM gravar no histórico
    if (sectionItems.length > 0) {
      const sectionIds = sectionItems.map((item) => item.id);
      get().removeMultipleSections(sectionIds, false);
      deletedSectionIds.push(...sectionIds);
    }

    // Remove contents agrupados por sectionId (se houver)
    if (contentItems.length > 0) {
      // Agrupa contents por sectionId
      const contentsBySectionId = contentItems.reduce((acc, item) => {
        if (!item.sectionId) return acc;

        if (!acc[item.sectionId]) {
          acc[item.sectionId] = [];
        }
        acc[item.sectionId].push(item.id);

        return acc;
      }, {} as Record<string, string[]>);

      // Remove contents de cada section
      Object.entries(contentsBySectionId).forEach(([sectionId, itemIds]) => {
        get().removeMultipleContents(sectionId, itemIds, false);
        deletedContentIds.push(...itemIds);
      });
    }

    // Limpa seleção
    get().clearEditSelection();

    // Registra uma única ação no histórico
    const totalDeleted = deletedSectionIds.length + deletedContentIds.length;

    recordHistory(get(), "deleteSelected", [selectedItems], {
      sectionIds: deletedSectionIds,
      contentIds: deletedContentIds,
    });

    infoToastService.show(
      itemsCountLabel(totalDeleted, "item excluído", "itens excluídos")
    );
    console.log(
      `Deletado ${totalDeleted} item(s) - Registrado como ação única no histórico`
    );
  },

  // Selecionar todos os itens do formulário
  selectAll: () => {
    get().selectAllForEdit();
    console.log("Todos os itens selecionados");
  },

  // Selecionar todos os itens da seção
  selectAllInSection: (sectionId) => {
    get().selectAllForEdit(sectionId);
    console.log(`✅ Todos os itens da seção ${sectionId} selecionados`);
  },

  // Desselecionar todos os itens do formulário
  deselectAll: () => {
    get().clearEditSelection();
    console.log("❌ Seleção limpa");
  },

  importFormQuestions: (importData) => {
  if (importData.length === 0) {
    console.warn("Nenhum dado para importar");
    return;
  }

  const importedSectionIds: string[] = [];
  const importedContentIds: string[] = [];
  let totalSections = 0;
  let totalContents = 0;

  // Processa cada operação de importação
  importData.forEach((data) => {
    if (data.isNewSection) {
      // Cria nova seção
      let newSectionId: string;

      if (data.afterSectionId) {
        newSectionId = get().addSectionAfter(
          data.afterSectionId,
          data.title,
          false     // Não registrar no histórico
        );
      } else {
        newSectionId = get().addSection(
          data.title, 
          undefined, // sem ordem de posicionamento ou seja adiciona no final
          false     // Não registrar no histórico
        );
      }

      importedSectionIds.push(newSectionId);
      totalSections++;

      // Adiciona conteúdos na nova seção
      if (data.contents.length > 0) {
        const contentIds = get().addMultipleContent(
          newSectionId,
          data.contents,
          undefined,  // Não adiciona após certo item pois não há nenhum dentro da seção
          false     // Não registrar no histórico
        );
        importedContentIds.push(...contentIds);
        totalContents += data.contents.length;
      }
    } else {
      // Adiciona conteúdos em seção existente
      if (data.targetSectionId && data.contents.length > 0) {
        const contentIds = get().addMultipleContent(
          data.targetSectionId,
          data.contents,
          data.afterContentId,
          false     // Não registrar no histórico
        );
        importedContentIds.push(...contentIds);
        totalContents += data.contents.length;
      }
    }
  });

  // Registra UMA ÚNICA AÇÃO no histórico
  recordHistory(
    get(),
    "importFormQuestions",
    [importData],
    {
      sectionIds: importedSectionIds,
      contentIds: importedContentIds,
      totalSections,
      totalContents,
    }
  );

  console.log(
    `📥 Importado ${totalSections} seção(ões) e ${totalContents} item(s) - Registrado como ação única no histórico`
  );
},
});
