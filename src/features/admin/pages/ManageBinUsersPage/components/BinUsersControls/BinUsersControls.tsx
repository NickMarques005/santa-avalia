import React, { useMemo } from "react";
import styles from "./BinUsersControls.module.scss";
import { BinUsersControlsProps } from "./types";
import DefaultControlRow from "@/shared/components/composition/row/DefaultControlRow";
import { useNavigate } from "react-router-dom";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import BinUsersSearchInput from "../BinUsersSearchInput";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import Button from "@/shared/components/controls/toggle/button/Button";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import {
  LuArrowLeft,
  LuDownload,
  LuEllipsisVertical,
  LuRotateCcw,
  LuTrash2,
} from "react-icons/lu";
import { PiSelectionBold, PiSelectionSlashBold } from "react-icons/pi";

type BinActionType =
  | "restore-all"
  | "export"
  | "empty-bin"
  | "select_users"
  | "exit_selection";

const BinUsersControls: React.FC<BinUsersControlsProps> = ({
  searchQuery,
  setSearchQuery,
  className = "",
  onRestoreAll,
  onEmptyBin,
  onExport,
  isRestoreAllLoading = false,
  isEmptyBinLoading = false,
  isExporting = false,
  selectionMode = false,
  selectionCount = 0,
  onEnterSelectionMode,
  onExitSelectionMode,
  onBulkRestore,
  onBulkDelete,
}) => {
  const { isTabletDown, isMobileLargeDown } = useResponsive();
  const navigate = useNavigate();

  const handleGoBack = () => navigate(CompleteAdminPaths.MANAGE_USERS);

  // Recalcula as opções conforme o modo de seleção
  const dropdownActions = useMemo<ActionDropdownOption<BinActionType>[]>(
    () => [
      {
        label: "Restaurar Todos",
        value: "restore-all",
        icon: LuRotateCcw,
        variant: "default",
        hasBottomDivider: true,
      },
      {
        label: "Exportar",
        value: "export",
        icon: LuDownload,
        variant: "default",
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
            value: "exit_selection" as BinActionType,
            icon: PiSelectionSlashBold,
            variant: "danger" as const,
          }
        : {
            label: "Selecionar usuários",
            value: "select_users" as BinActionType,
            icon: PiSelectionBold,
            variant: "default" as const,
          },
    ],
    [selectionMode],
  );

  const handleDropdownSelect = (value: BinActionType) => {
    if (value === "restore-all") onRestoreAll?.();
    if (value === "export") onExport?.();
    if (value === "empty-bin") onEmptyBin?.();
    if (value === "select_users") onEnterSelectionMode?.();
    if (value === "exit_selection") onExitSelectionMode?.();
  };

  const isBusy = isRestoreAllLoading || isEmptyBinLoading || isExporting;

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

          <BinUsersSearchInput value={searchQuery} onChange={setSearchQuery} />

          {/* Botões de bulk — visíveis apenas no selectionMode com ao menos 1 item */}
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
                buttonScheme={"neutral"}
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
                  scheme="white"
                  size="md"
                  leftIcon={LuDownload}
                  onClick={onExport}
                  disabled={isBusy}
                  loading={isExporting}
                  loadingText="Exportando..."
                >
                  Exportar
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
                      a.value === "select_users" ||
                      a.value === "exit_selection",
                  )}
                  onSelect={handleDropdownSelect}
                  buttonVariant="outline"
                  buttonScheme={"neutral"}
                  icon={LuEllipsisVertical}
                  iconSize={18}
                  ariaLabel="Mais opções"
                  dropdownMaxWidth={220}
                  disabled={isBusy}
                />
              </div>
            )}
        </div>
      </DefaultControlRow>
    </div>
  );
};

export default BinUsersControls;
