import React, { useMemo } from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import styles from "./ManageEventsPage.module.scss";
import AdminManageHeader from "@/features/admin/components/AdminManageHeader";
import { FaCalendarDays } from "react-icons/fa6";
import ManageEventsControls from "./components/ManageEventsControls";
import AdminEventsViewRenderer from "@/features/admin/components/AdminEventsViewRenderer";
import useAdminEventBehavior from "./hooks/useAdminEventBehavior";
import useAdminEventSelection from "./hooks/useAdminEventSelection";
import useAdminEventManagementActions from "./hooks/useAdminEventManagementActions";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { textHighlight } from "@/shared/utils/string/textHighlight";
import { LuCirclePlay, LuFileText, LuTrash2 } from "react-icons/lu";
import {
  ADMIN_EVENT_LIFECYCLE_CATEGORIES,
  ADMIN_EVENT_STATUS_CATEGORIES,
} from "./constants/adminEventFilters.options";

const ManageEventsPage: React.FC = () => {
  const {
    filters,
    events,
    stats,
    paginationControls,
    isListLoading,
    isListFetching,
    archiveEvent,
    unarchiveEvent,
    archiveManyEvents,
    unarchiveManyEvents,
    removeEvent,
    removeManyEvents,
  } = useAdminEventBehavior();

  const {
    searchControls,
    lifecycleControls,
    statusControls,
    viewToggleControls,
    viewToggleOptions,
  } = filters;

  const eventSelection = useAdminEventSelection();

  const {
    handleCardAction,
    archivingId,
    archivingIds,
    handleBulkArchive,
    handleBulkUnarchive,
    trashPanel,
    trashingId,
    handleConfirmTrash,
    bulkTrashPanel,
    trashingIds,
    handleOpenBulkTrash,
    handleConfirmBulkTrash,
  } = useAdminEventManagementActions({
    archiveEvent,
    unarchiveEvent,
    archiveManyEvents,
    unarchiveManyEvents,
    removeEvent,
    removeManyEvents,
    onTrashedMany: () => eventSelection.clearSelection(),
  });

  const pendingIds = useMemo(() => {
    const ids = new Set<string>([...archivingIds, ...trashingIds]);
    if (archivingId) ids.add(archivingId);
    if (trashingId) ids.add(trashingId);
    return ids;
  }, [archivingId, archivingIds, trashingId, trashingIds]);

  const viewMode = viewToggleControls.selected ?? "grid";
  const bulkCount = eventSelection.selection.count;
  const trashTargetName = trashPanel.payload?.name ?? "este evento";

  return (
    <>
      <ScreenFrame withBody={false}>
        <div className={styles.eventsContainer}>
          <AdminManageHeader
            title="Gerenciar Eventos"
            subtitle="Gerencie e monitore todos os eventos da plataforma"
            icon={FaCalendarDays}
            stats={[
              { key: "in_progress", icon: LuCirclePlay, value: stats.inProgress, label: "Em andamento", tone: "indigo" },
              { key: "draft", icon: LuFileText, value: stats.drafts, label: "Rascunhos", tone: "amber" },
            ]}
          />

          <div className={styles.contentBox}>
            <ManageEventsControls
              searchQuery={searchControls.search}
              onSearchChange={searchControls.onSearchChange}
              lifecycleFilter={lifecycleControls.selected}
              onLifecycleChange={lifecycleControls.onChange}
              lifecycleCategories={ADMIN_EVENT_LIFECYCLE_CATEGORIES}
              statusFilter={statusControls.selected}
              onStatusChange={statusControls.onChange}
              statusCategories={ADMIN_EVENT_STATUS_CATEGORIES}
              viewMode={viewMode}
              onViewModeChange={viewToggleControls.onChange}
              viewToggleOptions={viewToggleOptions}
              selectionMode={eventSelection.selectionMode}
              selectionCount={bulkCount}
              onEnterSelectionMode={eventSelection.enterSelectionMode}
              onExitSelectionMode={eventSelection.exitSelectionMode}
              onBulkArchive={() =>
                handleBulkArchive(
                  Array.from(eventSelection.selection.selectedIds),
                )
              }
              onBulkUnarchive={() =>
                handleBulkUnarchive(
                  Array.from(eventSelection.selection.selectedIds),
                )
              }
              onBulkTrash={handleOpenBulkTrash}
            />

            <AdminEventsViewRenderer
              viewMode={viewMode}
              mode="manage"
              events={events}
              isLoading={isListLoading || isListFetching}
              currentPage={paginationControls.currentPage}
              totalPages={paginationControls.totalPages}
              onPageChange={paginationControls.onPageChange}
              selectionMode={eventSelection.selectionMode}
              selectedIds={eventSelection.selection.selectedIds}
              pendingIds={pendingIds}
              onToggleSelect={eventSelection.selection.toggle}
              onAction={handleCardAction}
            />
          </div>
        </div>
      </ScreenFrame>

      <ConfirmationFloatingPanel
        isOpen={trashPanel.isOpen}
        onClose={trashPanel.close}
        onConfirm={handleConfirmTrash}
        title="Mover evento para a lixeira"
        description={textHighlight(
          `Mover "${trashTargetName}" para a lixeira? O evento poderá ser restaurado posteriormente.`,
          [trashTargetName],
        )}
        confirmText="Mover para lixeira"
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
      />

      <ConfirmationFloatingPanel
        isOpen={bulkTrashPanel.isOpen}
        onClose={bulkTrashPanel.close}
        onConfirm={() =>
          handleConfirmBulkTrash(
            Array.from(eventSelection.selection.selectedIds),
          )
        }
        title="Mover eventos selecionados para a lixeira"
        description={textHighlight(
          `Mover ${bulkCount} ${bulkCount === 1 ? "evento selecionado" : "eventos selecionados"} para a lixeira? Eles poderão ser restaurados posteriormente.`,
          [String(bulkCount)],
        )}
        confirmText={`Mover ${bulkCount === 1 ? "1 evento" : `${bulkCount} eventos`}`}
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
      />
    </>
  );
};

export default ManageEventsPage;