import { useEffect, useMemo, useState } from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import styles from "./DisciplineTemplatesPage.module.scss";
import DisciplineTemplatesToolbar from "./components/DisciplineTemplatesToolbar";
import DisciplineTemplateTable from "./components/DisciplineTemplateTable/DisciplineTemplateTable";
import { getDisciplineTemplateColumns } from "./components/DisciplineTemplateTableColumns/DisciplineTemplateTableColumns";
import { useDisciplineTemplateControls } from "./hooks/useDisciplineTemplateControls";
import { useDisciplineTemplateActions } from "./hooks/useDisciplineTemplateActions";
import { useTemplateDisciplineService } from "@/features/templates/hooks/useTemplateDisciplineService";
import { useTemplateSelection } from "@/features/templates/contexts/TemplateSelectionContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { getTemplateOwnershipOptions } from "@/features/templates/constants/templateOwnership.options";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import AddTemplateToEventsFloatingPanel from "@/features/templates/components/AddTemplateToEventsFloatingPanel";
import DisciplineTemplateDetailsSidebar from "@/features/templates/components/discipline/DisciplineTemplateDetailsSidebar";
import EditDisciplineTemplateSidebar from "@/features/templates/components/discipline/EditDisciplineTemplateSidebar";

interface DisciplineTemplatesPageProps {
  // valor de busca (já debounced) vindo de TemplatesStructure — ver
  // TemplatesStructure.tsx (render-prop, não useOutletContext, porque essa
  // página é passada como children explícito, não renderizada via <Outlet/>).
  search?: string;
}

const DisciplineTemplatesPage: React.FC<DisciplineTemplatesPageProps> = ({
  search = "",
}) => {
  const templateDisciplineService = useTemplateDisciplineService();
  const { selectionMode, disciplines: disciplineSelection } = useTemplateSelection();
  const { user } = useUser();
  const isAdmin = user?.role === "administrador";

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });

  const { sort, ownership } = useDisciplineTemplateControls();

  // Volta pra primeira página sempre que busca/filtro/sort mudam — mesmo
  // padrão de EditDisciplineResourcePage/EditEventMembersPage.
  useEffect(() => {
    setPaginationModel((prev) =>
      prev.page === 0 ? prev : { ...prev, page: 0 },
    );
  }, [search, sort.selected, ownership.selected]);

  const templatesQuery = templateDisciplineService.useListPaged({
    page: paginationModel.page + 1,
    limit: paginationModel.pageSize,
    search,
    sort: sort.selected,
    ownership: ownership.selected,
  });

  const items = templatesQuery.data?.data ?? [];
  const total = templatesQuery.data?.total ?? 0;
  const countAll = templatesQuery.data?.meta?.counts?.all ?? 0;
  const countMine = templatesQuery.data?.meta?.counts?.mine ?? 0;
  const ownershipOptions = useMemo(
    () => getTemplateOwnershipOptions({ all: countAll, mine: countMine }),
    [countAll, countMine],
  );

  const {
    handleMenuAction,
    confirmationProps,
    addToEventTarget,
    cancelAddToEvent,
    viewTarget,
    closeView,
    editTarget,
    closeEdit,
  } = useDisciplineTemplateActions();

  // Mesmo padrão de togglePageSelection/isPageFullySelected de
  // useEventDisciplineSelection/useAdminUserSelection, só que sobre o
  // SelectionState cru do TemplateSelectionContext (cross-tab) em vez de um
  // hook de seleção local à página.
  const pageIds = items.map((item) => item.id);
  const isPageFullySelected =
    pageIds.length > 0 && pageIds.every((id) => disciplineSelection.isSelected(id));
  const togglePageSelection = () => {
    if (isPageFullySelected) {
      pageIds.forEach((id) => disciplineSelection.deselect(id));
    } else {
      disciplineSelection.selectAll(pageIds);
    }
  };

  const columns = getDisciplineTemplateColumns({
    onMenuAction: handleMenuAction,
    currentUserId: user?.id,
    isAdmin,
    selectionMode,
    selectedIds: disciplineSelection.selectedIds,
    onToggleSelect: disciplineSelection.toggle,
    onTogglePageSelection: togglePageSelection,
    isPageFullySelected,
  });

  return (
    <div className={styles.pageContainer}>
      <DisciplineTemplatesToolbar
        sort={sort}
        ownership={{ ...ownership, options: ownershipOptions }}
      />

      <DisciplineTemplateTable
        columns={columns}
        items={items}
        total={total}
        isLoading={templatesQuery.isLoading || templatesQuery.isFetching}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />

      <ConfirmationFloatingPanel {...confirmationProps} />

      <AddTemplateToEventsFloatingPanel
        template={addToEventTarget}
        onClose={cancelAddToEvent}
      />

      <DisciplineTemplateDetailsSidebar
        open={!!viewTarget}
        onClose={closeView}
        template={viewTarget}
      />

      <EditDisciplineTemplateSidebar
        open={!!editTarget}
        onClose={closeEdit}
        template={editTarget}
      />
    </div>
  );
};

export default DisciplineTemplatesPage;
