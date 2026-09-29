import React from "react";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EventCompactPillsList from "@/features/events/components/EventCompactPillsList";
import { SelectEventsPickerProps } from "./types";
import styles from "./SelectEventsPicker.module.scss";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";

const SelectEventsPicker: React.FC<SelectEventsPickerProps> = ({
  events,
  search,
  onSearchChange,
  selectedIds,
  onToggleSelect,
  isLoading,
  isFetchingNextPage,
  fetchNextPage,
  hasNextPage,
  title = "Meus eventos",
  description = "Selecione um ou mais eventos para adicionar essa disciplina.",
  className,
}) => {
  const initialLoading = !!isLoading && events.length === 0;
  const reloadLoading = !!isLoading && events.length > 0;

  return (
    <ContentSection title={title} description={description} className={className}>
      <div className={styles.searchInput}>
        <SearchDynamicInputField
          id="select-events-search"
          placeholder="Buscar por nome do evento..."
          value={search}
          onChange={onSearchChange}
        />
      </div>

      <EventCompactPillsList
        events={events}
        selectionMode
        selectedMap={selectedIds}
        onToggleSelect={onToggleSelect}
        initialLoading={initialLoading}
        reloadLoading={reloadLoading}
        loadMore={() => fetchNextPage?.()}
        hasMore={!!hasNextPage}
        isLoadingMore={isFetchingNextPage}
        emptyComponent={
          <div className={styles.emptyState}>
            {search
              ? `Nenhum evento encontrado para "${search}".`
              : "Você ainda não participa de nenhum evento."}
          </div>
        }
      />
    </ContentSection>
  );
};

export default SelectEventsPicker;
