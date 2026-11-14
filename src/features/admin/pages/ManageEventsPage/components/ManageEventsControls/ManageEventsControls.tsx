import React, { useMemo } from "react";
import styles from "./ManageEventsControls.module.scss";
import { ManageEventsControlsProps } from "./types";
import AdminSearchInput from "@/features/admin/components/AdminSearchInput";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import DefaultControlRow from "@/shared/components/composition/row/DefaultControlRow";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { CompleteAdminManageEventPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import {
  LuArchive,
  LuArchiveRestore,
  LuEllipsisVertical,
  LuListFilter,
} from "react-icons/lu";
import { TbTrash } from "react-icons/tb";
import { PiSelectionBold, PiSelectionSlashBold } from "react-icons/pi";

type ManageEventsActionType = "select_events" | "exit_selection";

const ManageEventsControls: React.FC<ManageEventsControlsProps> = ({
  searchQuery,
  onSearchChange,
  className = "",
  lifecycleFilter,
  onLifecycleChange,
  lifecycleCategories,
  statusFilter,
  onStatusChange,
  statusCategories,
  viewMode,
  onViewModeChange,
  viewToggleOptions,
  selectionMode = false,
  selectionCount = 0,
  onEnterSelectionMode,
  onExitSelectionMode,
  onBulkArchive,
  onBulkUnarchive,
  onBulkTrash,
}) => {
  const { isTabletSmallDown } = useResponsive();

  const moreActions = useMemo<ActionDropdownOption<ManageEventsActionType>[]>(
    () => [
      selectionMode
        ? {
            label: "Sair da seleção",
            value: "exit_selection" as ManageEventsActionType,
            icon: PiSelectionSlashBold,
            variant: "danger" as const,
          }
        : {
            label: "Selecionar eventos",
            value: "select_events" as ManageEventsActionType,
            icon: PiSelectionBold,
            variant: "default" as const,
          },
    ],
    [selectionMode],
  );

  const handleMoreSelect = (value: ManageEventsActionType) => {
    if (value === "select_events") onEnterSelectionMode?.();
    if (value === "exit_selection") onExitSelectionMode?.();
  };

  return (
    <div className={`${styles.controlsSection} ${className}`}>
      <DefaultControlRow gap={"1rem"} className={styles.customRow}>
        <AdminSearchInput value={searchQuery} onChange={onSearchChange} placeholder="Buscar eventos..." />

        <div className={styles.toggleSection}>
          <ToggleGroup
            options={viewToggleOptions}
            value={viewMode}
            onChange={onViewModeChange}
            variant="square"
            scheme="admin"
          />

          {/* Ações de lote — visíveis apenas no selectionMode com ao menos 1 item */}
          {selectionMode && selectionCount > 0 && (
            <>
              <Button
                variant="filled"
                scheme="admin"
                size="md"
                leftIcon={LuArchive}
                onClick={onBulkArchive}
              >
                {isTabletSmallDown
                  ? `(${selectionCount})`
                  : `Arquivar (${selectionCount})`}
              </Button>
              <Button
                variant="filled"
                scheme="white"
                size="md"
                leftIcon={LuArchiveRestore}
                onClick={onBulkUnarchive}
              >
                {isTabletSmallDown
                  ? `(${selectionCount})`
                  : `Desarquivar (${selectionCount})`}
              </Button>
              <Button
                variant="filled"
                scheme="danger"
                size="md"
                leftIcon={TbTrash}
                onClick={onBulkTrash}
              >
                {isTabletSmallDown
                  ? `(${selectionCount})`
                  : `Lixeira (${selectionCount})`}
              </Button>
            </>
          )}

          <ButtonLink
            variant="filled"
            scheme="white"
            size="md"
            leftIcon={TbTrash}
            iconOnly={isTabletSmallDown}
            to={CompleteAdminManageEventPaths.BIN}
          >
            {isTabletSmallDown ? undefined : "Lixeira"}
          </ButtonLink>

          <ActionDropdown
            actions={moreActions}
            onSelect={handleMoreSelect}
            buttonVariant="outline"
            buttonScheme="neutral"
            icon={LuEllipsisVertical}
            iconSize={18}
            ariaLabel="Mais ações"
            dropdownMaxWidth={220}
            iconOnly
            showChevron={false}
          />
        </div>
      </DefaultControlRow>

      <DefaultControlRow>
        <div className={styles.filterSection}>
          <PillFilterGroup
            options={lifecycleCategories}
            selected={lifecycleFilter}
            onChange={onLifecycleChange}
            variant="category-blue"
            showIcons
            iconSize={16}
          />
          <SelectDropdown
            options={statusCategories}
            selected={statusFilter}
            onChange={onStatusChange}
            icon={LuListFilter}
            variant="blue"
            dropdownMaxWidth={220}
            containerClassName={styles.statusSelect}
          />
        </div>
      </DefaultControlRow>
    </div>
  );
};

export default ManageEventsControls;
