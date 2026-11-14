import React, { type ReactNode } from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import BaseList from "@/shared/components/display/list/BaseList";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import AdminReportGridCard from "../_cards/AdminReportGridCard";
import AdminReportBinCard from "../_cards/AdminReportBinCard";
import type {
  AdminReportCardActionHandler,
  AdminReportCardMode,
  AdminReportCardReport,
} from "../_cards/adminReportCard.types";
import styles from "./AdminReportsViewRenderer.module.scss";

const REPORT_CARD_HEIGHT = 280;
const REPORT_CARD_MIN_WIDTH = 300;

interface AdminReportsViewRendererProps {
  // manage → grade de cards; bin → lista de linhas da lixeira.
  mode: AdminReportCardMode;
  reports: AdminReportCardReport[];
  isLoading?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  selectionMode?: boolean;
  selectedIds?: Set<string>;
  pendingIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onAction: AdminReportCardActionHandler;
  emptyComponent?: ReactNode;
}

const AdminReportsViewRenderer: React.FC<AdminReportsViewRendererProps> = ({
  mode,
  reports,
  isLoading = false,
  currentPage,
  totalPages,
  onPageChange,
  selectionMode = false,
  selectedIds,
  pendingIds,
  onToggleSelect,
  onAction,
  emptyComponent,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const layoutGap = isMobileLargeDown ? 4 : 8;
  const isEmpty = !isLoading && reports.length === 0;

  const cardProps = (report: AdminReportCardReport) => ({
    report,
    selectionMode,
    isSelected: !!selectedIds?.has(report.id),
    isPending: !!pendingIds?.has(report.id),
    onToggleSelect,
    onAction,
  });

  if (mode === "bin") {
    return (
      <BaseList<AdminReportCardReport>
        items={reports}
        renderItem={(report) => <AdminReportBinCard key={report.id} {...cardProps(report)} />}
        gap={layoutGap}
        initialLoading={isLoading}
        initialLoadingComponent={<SkeletonCardList cardHeight="112px" />}
        isEmpty={isEmpty}
        emptyComponent={emptyComponent}
        usePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        containerClassName={styles.viewContainer}
      />
    );
  }

  return (
    <BaseGrid<AdminReportCardReport>
      items={reports}
      renderCard={(report) => <AdminReportGridCard key={report.id} {...cardProps(report)} />}
      minCardWidth={REPORT_CARD_MIN_WIDTH}
      gap={layoutGap}
      initialLoading={isLoading}
      initialLoadingComponent={
        <SkeletonCardGrid
          gridGap={layoutGap}
          cardMinWidth={REPORT_CARD_MIN_WIDTH}
          cardHeight={`${REPORT_CARD_HEIGHT}px`}
        />
      }
      isEmpty={isEmpty}
      emptyComponent={emptyComponent}
      usePagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      wrapperClassName={styles.viewContainer}
    />
  );
};

export default AdminReportsViewRenderer;
