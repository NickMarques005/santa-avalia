import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import { useEffect, useMemo, useState } from "react";
import { useTemplatesOutlet } from "@/features/desktop/subfeatures/library/templates/components/TemplatesStructure/templatesOutlet";
import styles from "./FormTemplatesPage.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import FormTemplatesToolbar from "./components/FormTemplatesToolbar";
import FormTemplatesRenderer from "./components/FormTemplatesRenderer";
import { useFormTemplateControls } from "./hooks/useFormTemplatesControls";
import { useFormTemplateActions } from "@/features/templates/hooks/useFormTemplateActions";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useTemplateFormService } from "@/features/templates/hooks/useTemplateFormService";
import { useTemplateSelection } from "@/features/templates/contexts/TemplateSelectionContext";
import { getTemplateOwnershipOptions } from "@/features/templates/constants/templateOwnership.options";
import { mapFormTemplateToEditFormTemplateItem } from "@/features/templates/helpers/mapFormTemplateToEditFormTemplateItem.helper";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import EditFormTemplateSidebar from "@/features/templates/components/form/EditFormTemplateSidebar";
import SingleFormTemplateExportFloatingPanel from "@/features/templates/components/form/export/SingleFormTemplateExportFloatingPanel";

const PAGE_SIZE = GRID_PAGE_SIZE;

const FormTemplatesPage: React.FC = () => {
  const { search } = useTemplatesOutlet();
  const { user } = useUser();
  const isAdmin = user?.role === "administrador";
  const { isTabletDown } = useResponsive();
  const templateFormService = useTemplateFormService();
  const { selectionMode, forms: formSelection } = useTemplateSelection();

  const [page, setPage] = useState(1);
  const { sort, ownership } = useFormTemplateControls();

  // Volta pra primeira página sempre que busca/filtro/sort mudam.
  useEffect(() => {
    setPage(1);
  }, [search, sort.selected, ownership.selected]);

  const templatesQuery = templateFormService.useList({
    page,
    limit: PAGE_SIZE,
    search,
    sort: sort.selected,
    ownership: ownership.selected,
  });

  const templates = templatesQuery.data?.data ?? [];
  const total = templatesQuery.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const countAll = templatesQuery.data?.meta?.counts?.all ?? 0;
  const countMine = templatesQuery.data?.meta?.counts?.mine ?? 0;
  const ownershipOptions = useMemo(
    () => getTemplateOwnershipOptions({ all: countAll, mine: countMine }),
    [countAll, countMine],
  );

  const items = useMemo(() => templates.map(mapFormTemplateToEditFormTemplateItem), [templates]);

  const { handleMenuAction, confirmationProps, editTarget, closeEdit, exportTarget, closeExport } =
    useFormTemplateActions({ templates });

  return (
    <div className={styles.pageContainer}>
      <FormTemplatesToolbar sort={sort} ownership={{ ...ownership, options: ownershipOptions }} />

      <FormTemplatesRenderer
        formTemplates={items}
        isTabletDown={isTabletDown}
        onMenuAction={handleMenuAction}
        isLoading={templatesQuery.isLoading || templatesQuery.isFetching}
        currentUserId={user?.id}
        isAdmin={isAdmin}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        selectionMode={selectionMode}
        selectedIds={formSelection.selectedIds}
        onToggleSelect={formSelection.toggle}
      />

      <ConfirmationFloatingPanel {...confirmationProps} />

      <EditFormTemplateSidebar open={!!editTarget} onClose={closeEdit} template={editTarget} />

      <SingleFormTemplateExportFloatingPanel isOpen={!!exportTarget} onClose={closeExport} template={exportTarget} />
    </div>
  );
};

export default FormTemplatesPage;
