import React, { useState, useCallback, useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { BuilderSearchItemContext } from "./BuilderSearchItemContext";
import { BuilderSearchItemContextValue, BuilderSearchItemProviderProps } from "./types";
import { FormContent } from "@/features/form/types/form-content.types";
import { BuilderSearchResultItem } from "../../types/builder-search.types";

const BuilderSearchItemProvider: React.FC<BuilderSearchItemProviderProps> = ({ children }) => {
  // Estado local
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<BuilderSearchResultItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Store
  const sections = useFormBuilderStore((s) => s.sections.sections);
  const selectItem = useFormBuilderStore((s) => s.selectItem);

  // Normalizar texto (remover acentos e converter para minúsculas)
  const normalizeText = useCallback((text: string): string => {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }, []);

  // Extrair nome do item de conteúdo
  const getContentName = useCallback((content: FormContent): string => {
    if (content.type === "question") {
      return content.question || "Pergunta sem título";
    }
    if (content.type === "title-description") {
      return content.title || "Título sem texto";
    }
    if (content.type === "image") {
      return content.title || content.description || "Imagem";
    }
    if (content.type === "video") {
      return content.title || content.description || "Vídeo";
    }
    return "";
  }, []);

  // Gerar preview do conteúdo
  const getContentPreview = useCallback((content: FormContent): string | undefined => {
    if (content.type === "question") {
      return content.description || undefined;
    }
    if (content.type === "title-description") {
      return content.description || undefined;
    }
    return undefined;
  }, []);

  /**
   * Seleciona um item e navega até ele
   * Usada tanto para navegação automática quanto manual
   */
  const navigateToItem = useCallback(
    (result: BuilderSearchResultItem) => {
      console.log(`[BuilderSearch] Navegando para: [${result.type}] ${result.name}`);

      if (result.type === "section") {
        selectItem({
          id: result.id,
          type: "section",
          sectionId: null,
        });
      } else {
        selectItem({
          id: result.id,
          type: result.type,
          sectionId: result.sectionId!,
        });
      }
    },
    [selectItem]
  );

  // Ações de Busca

  // Executar busca de itens do formulário
  const performSearch = useCallback(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);

    const normalizedQuery = normalizeText(searchQuery.trim());
    const results: BuilderSearchResultItem[] = [];

    // Busca em todas as seções
    sections.forEach((section) => {
      const sectionTitle = section.title || "Seção sem título";
      const normalizedSectionTitle = normalizeText(sectionTitle);

      // Verifica se a seção corresponde à busca
      if (normalizedSectionTitle.includes(normalizedQuery)) {
        results.push({
          id: section.id,
          type: "section",
          sectionId: null,
          name: sectionTitle,
        });
      }

      // Busca em todos os conteúdos da seção
      section.content.forEach((content) => {
        const contentName = getContentName(content);
        const normalizedContentName = normalizeText(contentName);
        const contentPreview = getContentPreview(content);

        // Verifica se o nome do conteúdo corresponde à busca
        if (normalizedContentName.includes(normalizedQuery)) {
          results.push({
            id: content.id,
            type: content.type,
            sectionId: section.id,
            name: contentName,
            preview: contentPreview,
          });
        }
        // Verifica também no preview/descrição
        else if (contentPreview) {
          const normalizedPreview = normalizeText(contentPreview);
          if (normalizedPreview.includes(normalizedQuery)) {
            results.push({
              id: content.id,
              type: content.type,
              sectionId: section.id,
              name: contentName,
              preview: contentPreview,
            });
          }
        }
      });
    });

    setSearchResults(results);
    setIsSearching(false);

    console.log(`[BuilderSearch] Busca realizada: "${searchQuery}"`);
    console.log(`[BuilderSearch] Resultados encontrados: ${results.length}`);
    results.forEach((result, index) => {
      console.log(`  ${index + 1}. [${result.type}] ${result.name}`);
    });

    // Navega automaticamente para o primeiro resultado (se houver)
    if (results.length > 0) {
      const firstResult = results[0];
      console.log(`[BuilderSearch] Navegando automaticamente para o primeiro resultado`);
      navigateToItem(firstResult);
    }
  }, [searchQuery, sections, normalizeText, getContentName, getContentPreview, navigateToItem]);

  /**
   * Seleciona um resultado da lista de busca
   * Não fecha a busca, permitindo navegar entre resultados
   */
  const selectSearchResult = useCallback(
    (result: BuilderSearchResultItem) => {
      console.log(`[BuilderSearch] Resultado selecionado manualmente`);
      navigateToItem(result);
    },
    [navigateToItem]
  );

  // Ações para abrir/fechar/toggle busca

  const openSearch = useCallback(() => {
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
  }, []);

  const toggleSearch = useCallback(() => {
    setIsSearchOpen((prev) => !prev);
    if (isSearchOpen) {
      // Se está fechando, limpa
      setSearchQuery("");
      setSearchResults([]);
    }
  }, [isSearchOpen]);

  const clearSearch = useCallback(() => {
    setSearchQuery("");
    setSearchResults([]);
  }, []);

  const value: BuilderSearchItemContextValue = useMemo(
    () => ({
      isSearchOpen,
      searchQuery,
      searchResults,
      isSearching,
      openSearch,
      closeSearch,
      toggleSearch,
      setSearchQuery,
      performSearch,
      clearSearch,
      selectSearchResult,
    }),
    [
      isSearchOpen,
      searchQuery,
      searchResults,
      isSearching,
      openSearch,
      closeSearch,
      toggleSearch,
      setSearchQuery,
      performSearch,
      clearSearch,
      selectSearchResult,
    ]
  );

  return (
    <BuilderSearchItemContext.Provider value={value}>
      {children}
    </BuilderSearchItemContext.Provider>
  );
};

export default BuilderSearchItemProvider;