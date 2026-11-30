import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import { useEffect, useMemo, useState } from "react";
import { useTemplatesOutlet } from "@/features/desktop/subfeatures/library/templates/components/TemplatesStructure/templatesOutlet";
import styles from "./ReportTemplatesPage.module.scss";
import { useUser } from "@/app/contexts/global/user/UserContext";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { useTemplateSelection } from "@/features/templates/contexts/TemplateSelectionContext";
import { useTemplateReportService } from "@/features/templates/hooks/useTemplateReportService";
import { useReportTemplateActions } from "@/features/templates/hooks/useReportTemplateActions";
import { getTemplateOwnershipOptions } from "@/features/templates/constants/templateOwnership.options";
import ReportTemplateFloatingPanel from "@/features/templates/components/report/ReportTemplateFloatingPanel";
import ReportTemplatesToolbar from "./components/ReportTemplatesToolbar";
import ReportTemplateGrid from "./components/ReportTemplatesGrid";
import { useReportTemplateControls } from "./hooks/useReportTemplateControls";

const PAGE_SIZE = GRID_PAGE_SIZE;

const ReportTemplatesPage: React.FC = () => {
  const { search } = useTemplatesOutlet();
  const { user } = useUser();
  const isAdmin = user?.role === "administrador";
  const service = useTemplateReportService();
  const { selectionMode, reports: reportSelection } = useTemplateSelection();
  const { handleMenuAction, confirmationProps, editTarget, closeEdit } = useReportTemplateActions();

  const [page, setPage] = useState(1);
  const { sorter, ownership, reportType, format, isFilterActive, resetFilters } = useReportTemplateControls();

  // Volta pra primeira página sempre que busca/filtro/sort mudam.
  useEffect(() => {
    setPage(1);
  }, [search, sorter.selected, ownership.selected, reportType.selected, format.selected]);

  const templatesQuery = service.useList({
    page,
    limit: PAGE_SIZE,
    search,
    sort: sorter.selected,
    ownership: ownership.selected,
    reportType: reportType.selected === "all" ? undefined : reportType.selected,
    format: format.selected === "all" ? undefined : format.selected,
  });

  const templates = templatesQuery.data?.data ?? [];
  const totalPages = Math.max(1, Math.ceil((templatesQuery.data?.total ?? 0) / PAGE_SIZE));
  const countAll = templatesQuery.data?.meta?.counts?.all ?? 0;
  const countMine = templatesQuery.data?.meta?.counts?.mine ?? 0;
  const ownershipOptions = useMemo(
    () => getTemplateOwnershipOptions({ all: countAll, mine: countMine }),
    [countAll, countMine],
  );

  // O pill de dono tem contagem própria; os demais filtros entram no contador do sheet mobile.
  const activeFilterCount = [ownership.selected, reportType.selected, format.selected].filter((v) => v !== "all").length;

  return (
    <div className={styles.reportTemplatesView}>
      <ReportTemplatesToolbar
        sort={sorter}
        ownership={{ ...ownership, options: ownershipOptions }}
        reportType={reportType}
        format={format}
        activeFilterCount={activeFilterCount}
        onResetFilters={resetFilters}
      />

      <ReportTemplateGrid
        templates={templates}
        onMenuAction={handleMenuAction}
        isLoading={templatesQuery.isLoading || templatesQuery.isFetching}
        currentUserId={user?.id}
        isAdmin={isAdmin}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        selectionMode={selectionMode}
        selectedIds={reportSelection.selectedIds}
        onToggleSelect={reportSelection.toggle}
        isFiltered={isFilterActive || search.trim().length > 0}
        onClearFilters={resetFilters}
      />

      <ConfirmationFloatingPanel {...confirmationProps} />

      <ReportTemplateFloatingPanel isOpen={!!editTarget} onClose={closeEdit} template={editTarget} />
    </div>
  );
};

export default ReportTemplatesPage;
