import React from "react";
import styles from "./TemplatePillsList.module.scss";
import { TemplatePillsListProps } from "./types";
import BasePillsList from "@/shared/components/display/list/BasePillsList";
import PillDisciplineTemplateCard from "@/shared/components/display/card/discipline/PillDisciplineTemplateCard";

const TemplatePillsList: React.FC<TemplatePillsListProps> = ({
  templates = [],
  selectionMode = false,
  selectedMap = {},
  disabledMap = {},
  onToggleSelect,
  initialLoading,
  reloadLoading,
  loadMore,
  hasMore,
  isLoadingMore,
}) => {
  return (
    <BasePillsList
      items={templates}
      selectionMode={selectionMode}
      selectedIds={selectedMap}
      onToggleSelect={onToggleSelect}
      disabledIds={disabledMap}
      containerClassName={styles.listWrapper}
      initialLoading={initialLoading}
      reloadLoading={reloadLoading}
      loadMore={loadMore}
      hasMore={hasMore}
      isLoadingMore={isLoadingMore}
      paginatedSkeletonCount={3}
      renderPill={({ item, selected, disabled, toggleSelect }) => (
        <PillDisciplineTemplateCard
          key={item.id}
          id={item.id}
          name={item.name}
          description={item.description}
          avatarUrl={item.avatarUrl}
          selectionMode={selectionMode}
          selected={selected}
          disabled={disabled}
          ariaLabel={`${selected ? "Remover" : "Selecionar"} template ${item.name}`}
          onToggleSelect={toggleSelect}
        />
      )}
    />
  );
};

export default React.memo(TemplatePillsList);
