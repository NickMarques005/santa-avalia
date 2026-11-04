import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import SelectableWrapper from "@/shared/components/controls/toggle/selectable/SelectableWrapper";
import ReportTemplateCard from "@/features/templates/components/report/ReportTemplateCard";
import { getReportTemplateMenuOptions } from "@/features/templates/helpers/getReportTemplateMenuOptions.helper";
import styles from "./ReportTemplateGrid.module.scss";
import { ReportTemplateGridProps } from "./types";
import EmptyReportTemplateFallback from "../EmptyReportTemplateFallback";

// Grade única pra todos os breakpoints: o minCardWidth já vira 1 coluna no mobile.
const ReportTemplateGrid: React.FC<ReportTemplateGridProps> = ({
  templates,
  onMenuAction,
  isLoading = false,
  currentUserId,
  isAdmin = false,
  currentPage,
  totalPages,
  onPageChange,
  selectionMode = false,
  selectedIds,
  onToggleSelect,
  isFiltered = false,
  onClearFilters,
}) => (
  <BaseGrid
    items={templates}
    renderCard={(template) => {
      const card = (
        <ReportTemplateCard
          key={template.id}
          template={template}
          className={styles.card}
          onOpen={() => onMenuAction("use", template)}
          actions={getReportTemplateMenuOptions(template, currentUserId, isAdmin)}
          onSelectAction={(value) => onMenuAction(value as never, template)}
        />
      );

      if (!selectionMode) return card;

      return (
        <SelectableWrapper
          selected={!!selectedIds?.has(template.id)}
          onToggle={() => onToggleSelect?.(template.id)}
          ariaLabel={`Selecionar ${template.title}`}
        >
          {card}
        </SelectableWrapper>
      );
    }}
    isEmpty={templates.length === 0}
    emptyComponent={<EmptyReportTemplateFallback filtered={isFiltered} onClearFilters={onClearFilters} />}
    initialLoading={isLoading}
    wrapperClassName={styles.wrapper}
    className={styles.grid}
    minCardWidth={260}
    gap={16}
    usePagination
    currentPage={currentPage}
    totalPages={totalPages}
    onPageChange={onPageChange}
    initialLoadingComponent={
      <SkeletonCardGrid gridGap={16} cardMinWidth={260} cardHeight="320px" gridClassName={styles.grid} />
    }
  />
);

export default ReportTemplateGrid;
