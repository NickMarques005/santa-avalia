import React from "react";
import { LuPlus, LuSearch } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseInputField from "@/shared/components/controls/input/BaseInputField";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import ActionBar from "@/shared/components/composition/action-bar/ActionBar";
import DisciplineTemplatePillsList from "./components/DisciplineTemplatePillsList";
import { useDisciplineTemplatesSearch } from "@/features/templates/hooks/useDisciplineTemplatesSearch";
import { useSelectDisciplineTemplates } from "@/features/templates/hooks/useSelectDisciplineTemplates";
import { DisciplineTemplatePickerProps } from "./types";
import styles from "./DisciplineTemplatePicker.module.scss";

// Componente autocontido: busca, pagina e gerencia seleção de templates de
// disciplina sozinho — só precisa de `onAddTemplates` de fora. Usado tanto na
// criação de evento novo (DisciplinesEventView) quanto na criação de
// disciplinas num evento já existente (CreateEventDisciplineFloatingPanel).
const DisciplineTemplatePicker: React.FC<DisciplineTemplatePickerProps> = ({
  existingNames = [],
  onAddTemplates,
  title = "Templates de disciplinas",
  description = "Selecione modelos prontos de disciplinas para acelerar a criação da sua estrutura.",
  className,
  limit = 20,
}) => {
  const { templates, search, setSearch, isLoading, isFetchingNextPage, fetchNextPage, hasNextPage } =
    useDisciplineTemplatesSearch({ limit, debounceMs: 500 });

  const {
    selectionMode,
    selectedIds,
    toggleSelect,
    selectedList,
    commitSelection,
    toggleSelectionMode,
    disabledMap,
  } = useSelectDisciplineTemplates({ templates, existingNames, onAddTemplates });

  const initialLoading = isLoading && templates.length === 0;
  const reloadLoading = isLoading && templates.length > 0;

  return (
    <ContentSection title={title} description={description} className={className}>
      <div className={styles.searchInput}>
        <BaseInputField
          id="discipline-template-search"
          leftIcon={LuSearch}
          placeholder="Buscar templates por nome..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <ActionBar>
        <Button onClick={toggleSelectionMode} variant="outline">
          {selectionMode ? "Cancelar seleção" : "Selecionar templates"}
        </Button>
      </ActionBar>

      <DisciplineTemplatePillsList
        templates={templates}
        selectionMode={selectionMode}
        selectedMap={selectedIds}
        onToggleSelect={toggleSelect}
        disabledMap={disabledMap}
        initialLoading={initialLoading}
        reloadLoading={reloadLoading}
        loadMore={() => fetchNextPage?.()}
        hasMore={!!hasNextPage}
        isLoadingMore={isFetchingNextPage}
        emptyComponent={
          <div className={styles.emptyState}>
            {search
              ? `Nenhum template encontrado para "${search}".`
              : "Nenhum template de disciplina disponível ainda."}
          </div>
        }
      />

      {selectionMode && (
        <div className={styles.footer}>
          <Button leftIcon={LuPlus} onClick={commitSelection} disabled={selectedList.length === 0}>
            Adicionar {selectedList.length > 0 ? `(${selectedList.length})` : ""}
          </Button>
        </div>
      )}
    </ContentSection>
  );
};

export default DisciplineTemplatePicker;
