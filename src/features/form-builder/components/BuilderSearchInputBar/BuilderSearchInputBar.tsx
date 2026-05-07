import React, { useEffect, useState } from "react";
import clsx from "clsx";
import styles from "./BuilderSearchInputBar.module.scss";
import SearchButtonInputField from "@/shared/components/controls/input/SearchButtonInputField";
import { AnimatePresence, motion } from "framer-motion";
import { useBuilderSearchItem } from "../../contexts/BuilderSearchItemContext";
import BuilderSearchResultsList from "./components/BuilderSearchResultsList";
import { BuilderSearchResultItem } from "../../types/builder-search.types";
import { BuilderSearchInputBarProps } from "./types";

const BuilderSearchInputBar: React.FC<BuilderSearchInputBarProps> = ({
  isMobile = false,
}) => {
  const {
    isSearchOpen,
    searchQuery,
    searchResults,
    setSearchQuery,
    performSearch,
    clearSearch,
    selectSearchResult,
  } = useBuilderSearchItem();

  // Estado local para controlar visibilidade da lista de resultados
  const [showResultsList, setShowResultsList] = useState(false);

  const hasResults = searchResults.length > 0;

  const handleSearch = () => {
    performSearch();
    if (searchResults.length > 0) {
      setShowResultsList(true);
    }
  };

  const handleClear = () => {
    clearSearch();
    setShowResultsList(false);
  };

  const handleSelectResult = (result: BuilderSearchResultItem) => {
    selectSearchResult(result);
    // Mantém a lista aberta para permitir navegação entre resultados
  };

  const handleCloseResultsList = () => {
    setShowResultsList(false);
  };

  // Atualiza visibilidade da lista quando os resultados mudam
  useEffect(() => {
    if (searchResults.length > 0 && searchQuery.trim()) {
      setShowResultsList(true);
    } else {
      setShowResultsList(false);
    }
  }, [searchResults, searchQuery]);

  if (!isSearchOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className={clsx(styles.searchContainer, { [styles.mobile]: isMobile })}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
      >
        <div className={styles.searchWrapper}>
          <SearchButtonInputField
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={handleSearch}
            onClear={handleClear}
            placeholder={"Buscar seções, perguntas..."}
            buttonAriaLabel="Buscar item"
            variant="filled"
            inputSize="md"
            className={styles.searchInput}
          />

          {/* Lista de resultados */}
          {showResultsList && hasResults && (
            <BuilderSearchResultsList
              results={searchResults}
              onSelectResult={handleSelectResult}
              onClose={handleCloseResultsList}
            />
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default BuilderSearchInputBar;
