import React from "react";
import styles from "./EventCompactPillsList.module.scss";
import { EventCompactPillsListProps } from "./types";
import BasePillsList from "@/shared/components/display/list/BasePillsList";
import EventCompactItemCard from "@/features/events/components/_cards/EventCompactItemCard";

const EventCompactPillsList: React.FC<EventCompactPillsListProps> = ({
  events = [],
  selectionMode = false,
  selectedMap = {},
  onToggleSelect,
  initialLoading,
  reloadLoading,
  loadMore,
  hasMore,
  isLoadingMore,
  emptyComponent,
}) => {
  return (
    <BasePillsList
      items={events}
      selectionMode={selectionMode}
      selectedIds={selectedMap}
      onToggleSelect={onToggleSelect}
      containerClassName={styles.listWrapper}
      initialLoading={initialLoading}
      reloadLoading={reloadLoading}
      loadMore={loadMore}
      hasMore={hasMore}
      isLoadingMore={isLoadingMore}
      paginatedSkeletonCount={3}
      emptyComponent={emptyComponent}
      renderPill={({ item, selected, disabled, toggleSelect }) => (
        <EventCompactItemCard
          key={item.id}
          id={item.id}
          name={item.name}
          description={item.description}
          avatarUrl={item.avatarUrl}
          selectionMode={selectionMode}
          selected={selected}
          disabled={disabled}
          ariaLabel={`${selected ? "Remover" : "Selecionar"} evento ${item.name}`}
          onToggleSelect={toggleSelect}
        />
      )}
    />
  );
};

export default React.memo(EventCompactPillsList);
