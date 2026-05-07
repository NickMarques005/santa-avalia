// src/features/.../components/TemplatePillsList.tsx
import React from "react";
import clsx from "clsx";
import styles from "./TemplatePillsList.module.scss";
import { TemplatePillsListProps } from "./types";
import BasePillsList from "@/shared/components/display/list/BasePillsList";
import { FaGraduationCap } from "react-icons/fa6";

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
      renderPill={({
        item,
        selected,
        disabled,
        toggleSelect,
        selectionMode,
      }) => (
        <button
          key={item.id}
          type="button"
          className={clsx(
            styles.pill,
            selectionMode && styles.selectable,
            selected && styles.selected,
            disabled && styles.disabled,
          )}
          onClick={() => !disabled && selectionMode && toggleSelect()}
          title={(item as any).name}
          aria-pressed={selected}
        >
          <div className={styles.left}>
            <div className={styles.icon}>
              <FaGraduationCap size={16} color="#fff" />
            </div>
            <div className={styles.textWrapper}>
              <div className={styles.name}>{(item as any).name}</div>
              {(item as any).description && (
                <div className={styles.desc}>{(item as any).description}</div>
              )}
            </div>
          </div>
          <div className={styles.meta}>
            {disabled ? (
              <span className={styles.already}>Adicionado</span>
            ) : selectionMode ? (
              selected ? (
                "Selecionado"
              ) : (
                ""
              )
            ) : (
              ""
            )}
          </div>
        </button>
      )}
    />
  );
};

export default React.memo(TemplatePillsList);
