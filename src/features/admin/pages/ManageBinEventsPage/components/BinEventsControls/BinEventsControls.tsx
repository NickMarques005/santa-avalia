import React, { useMemo } from "react";
import styles from "./BinEventsControls.module.scss";
import { BinEventsControlsProps } from "./types";
import DefaultControlRow from "@/shared/components/composition/row/DefaultControlRow";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup";
import { useNavigate } from "react-router-dom";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import AdminEventsSearchInput from "@/features/admin/pages/ManageEventsPage/components/AdminEventsSearchInput";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import Button from "@/shared/components/controls/toggle/button/Button";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import {
  LuArrowLeft,
  LuEllipsisVertical,
  LuRotateCcw,
  LuTrash2,
} from "react-icons/lu";
import { PiSelectionBold, PiSelectionSlashBold } from "react-icons/pi";

type BinEventActionType = "restore-all" | "empty-bin" | "select_events" | "exit_selection";

const BinEventsControls: React.FC<BinEventsControlsProps> = ({
  searchQuery,
  onSearchChange,
  className = "",
  viewMode,
  onViewModeChange,
  viewToggleOptions,
  onRestoreAll,
  onEmptyBin,
  isRestoreAllLoading = false,
  isEmptyBinLoading = false,
  selectionMode = false,
  selectionCount = 0,
  onEnterSelectionMode,
  onExitSelectionMode,
  onBulkRestore,
  onBulkDelete,
}) => {
  const { isTabletDown, isMobileLargeDown } = useResponsive();
  const navigate = useNavigate();

  const handleGoBack = () => navigate(CompleteAdminPaths.MANAGE_EVENTS);

  const dropdownActions = useMemo<ActionDropdownOption<BinEventActionType>[]>(
    () => [
      {
        label: "Restaurar Todos",
        value: "restore-all",
        icon: LuRotateCcw,
        variant: "default",
        hasBottomDivider: true,
      },
      {
        label: "Esvaziar Lixeira",
        value: "empty-bin",
        icon: LuTrash2,
        variant: "danger",
        hasBottomDivider: true,
      },
      selectionMode
        ? {
            label: "Sair da seleção",
            value: "exit_selection" as BinEventActionType,
            icon: PiSelectionSlashBold,
            variant: "danger" as const,
          }
        : {
            label: "Selecionar eventos",
            value: "select_events" as BinEventActionType,
            icon: PiSelectionBold,
            variant: "default" as const,
          },
    ],
    [selectionMode],
  );

  const handleDropdownSelect = (value: BinEventActionType) => {
    if (value === "restore-all") onRestoreAll?.();
    if (value === "empty-bin") onEmptyBin?.();
    if (value === "select_events") onEnterSelectionMode?.();
    if (value === "exit_selection") onExitSelectionMode?.();
  };

  const isBusy = isRestoreAllLoading || isEmptyBinLoading;

  return (
    <div className={`${styles.controlsSection} ${className}`}>
      <DefaultControlRow>
        <div className={styles.leftSection}>
          <IconToggleButton
            icon={LuArrowLeft}
            iconSize={20}
            ariaLabel="Voltar"
            onClick={handleGoBack}
            variant="ghost"
            scheme="neutral"
            size="md"
          />

          <AdminEventsSearchInput value={searchQuery} onChange={onSearchChange} />

          <ToggleGroup
            options={viewToggleOptions}
            value={viewMode}
            onChange={onViewModeChange}
            variant="square"
          />

          {selectionMode && selectionCount > 0 && (
            <div className={styles.bulkActions}>
              <Button
                variant="filled"
                scheme="white"
                size="md"
                leftIcon={LuRotateCcw}
                onClick={onBulkRestore}
              >
                {isMobileLargeDown
                  ? `(${selectionCount})`
                  : `Restaurar (${selectionCount})`}
              </Button>
              <Button
                variant="filled"
                scheme="danger"
                size="md"
                leftIcon={LuTrash2}
                onClick={onBulkDelete}
              >
                {isMobileLargeDown
                  ? `(${selectionCount})`
                  : `Excluir (${selectionCount})`}
              </Button>
            </div>
          )}

          {isMobileLargeDown && (
            <ActionDropdown
              actions={dropdownActions}
              onSelect={handleDropdownSelect}
              buttonVariant="outline"
              buttonScheme="neutral"
              icon={LuEllipsisVertical}
              iconSize={18}
              ariaLabel="Mais opções"
              dropdownMaxWidth={220}
              disabled={isBusy}
            />
          )}
        </div>

        <div className={styles.rightSection}>
          {isTabletDown && !isMobileLargeDown && (
            <ActionDropdown
              actions={dropdownActions}
              onSelect={handleDropdownSelect}
              buttonVariant="outline"
              buttonScheme="neutral"
              icon={LuEllipsisVertical}
              iconSize={18}
              ariaLabel="Mais opções"
              dropdownMaxWidth={220}
              disabled={isBusy}
            />
          )}

          {!isTabletDown && (
            <div className={styles.toggleSection}>
              <Button
                variant="filled"
                scheme="white"
                size="md"
                leftIcon={LuRotateCcw}
                onClick={onRestoreAll}
                loading={isRestoreAllLoading}
                disabled={isBusy || !onRestoreAll}
              >
                Restaurar Todos
              </Button>
              <Button
                variant="filled"
                scheme="danger"
                size="md"
                leftIcon={LuTrash2}
                onClick={onEmptyBin}
                loading={isEmptyBinLoading}
                disabled={isBusy || !onEmptyBin}
              >
                Esvaziar Lixeira
              </Button>
              <ActionDropdown
                actions={dropdownActions.filter(
                  (a) =>
                    a.value === "select_events" || a.value === "exit_selection",
                )}
                onSelect={handleDropdownSelect}
                buttonVariant="outline"
                buttonScheme="neutral"
                icon={LuEllipsisVertical}
                iconSize={18}
                ariaLabel="Mais opções"
                dropdownMaxWidth={220}
                disabled={isBusy}
                showChevron={false}
              />
            </div>
          )}
        </div>
      </DefaultControlRow>
    </div>
  );
};

export default BinEventsControls;
