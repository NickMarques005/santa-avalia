import React from "react";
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

type BinActionType = "restore-all" | "export" | "empty-bin";

const binActionOptions: ActionDropdownOption<BinActionType>[] = [
  {
    label: "Restaurar Todos",
    value: "restore-all",
    icon: LuRotateCcw,
    variant: "default",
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
  },
];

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
}) => {
  const { isTabletDown, isMobileLargeDown } = useResponsive();
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(CompleteAdminPaths.MANAGE_USERS);
  };

  const handleDropdownSelect = (value: BinActionType) => {
    switch (value) {
      case "restore-all":
        onRestoreAll?.();
        break;
      case "export":
        onExport?.();
        break;
      case "empty-bin":
        onEmptyBin?.();
        break;
    }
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

          {isMobileLargeDown && (
            <ActionDropdown
              actions={binActionOptions}
              onSelect={handleDropdownSelect}
              variant="toggle-icon-light"
              icon={LuEllipsisVertical}
              iconSize={18}
              ariaLabel="Mais opções"
              dropdownMaxWidth={200}
              disabled={isBusy}
            />
          )}
        </div>

        <div className={styles.rightSection}>
          <BinUsersSearchInput value={searchQuery} onChange={setSearchQuery} />

          {isTabletDown && !isMobileLargeDown && (
            <div className={styles.toggleSection}>
              <ActionDropdown
                actions={binActionOptions}
                onSelect={handleDropdownSelect}
                variant="toggle-icon-light"
                icon={LuEllipsisVertical}
                iconSize={18}
                ariaLabel="Mais opções"
                dropdownMaxWidth={200}
                disabled={isBusy}
              />
            </div>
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
                loadingText={"Exportando..."}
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
            </div>
          )}
        </div>
      </DefaultControlRow>
    </div>
  );
};

export default BinUsersControls;
