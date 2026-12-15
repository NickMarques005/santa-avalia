import React, { useMemo } from "react";
import styles from "./ManageUsersControls.module.scss";
import { ManageUsersControlsProps } from "./types";
import AppUserStatusFilter from "../AppUserStatusFilter";
import AppUsersSearchInput from "../AppUsersSearchInput";
import Button from "@/shared/components/controls/toggle/button/Button";
import DefaultControlRow from "@/shared/components/composition/row/DefaultControlRow";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { TbMail, TbMailExclamation, TbTrash, TbUserPlus } from "react-icons/tb";
import { LuDownload, LuEllipsisVertical, LuShieldCheck } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteAdminManageUserPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import ButtonLinkWithBadge from "@/shared/components/controls/toggle/link/ButtonLinkWithBadge";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { PiSelectionBold, PiSelectionSlashBold } from "react-icons/pi";

type ManageUsersActionType = "export" | "access_policy" | "select_users" | "exit_selection";

const ManageUsersControls: React.FC<ManageUsersControlsProps> = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  className = "",
  onCreateUser,
  onExport,
  onOpenAccessPolicy,
  isExporting = false,
  pendingRequestCount = 0,
  selectionMode = false,
  selectionCount = 0,
  onEnterSelectionMode,
  onExitSelectionMode,
  onBulkDelete,
  emailUnverifiedOnly = false,
  onToggleEmailUnverifiedOnly,
}) => {
  const { isTabletSmallDown } = useResponsive();

  // Recalcula as opções conforme o modo de seleção
  const manageUsersActions = useMemo<
    ActionDropdownOption<ManageUsersActionType>[]
  >(
    () => [
      {
        label: "Exportar",
        value: "export",
        icon: LuDownload,
        variant: "default",
      },
      {
        label: "Regras de acesso",
        value: "access_policy",
        icon: LuShieldCheck,
        variant: "default",
        hasBottomDivider: true,
      },
      selectionMode
        ? {
            label: "Sair da seleção",
            value: "exit_selection",
            icon: PiSelectionSlashBold,
            variant: "danger",
          }
        : {
            label: "Selecionar usuários",
            value: "select_users",
            icon: PiSelectionBold,
            variant: "default",
          },
    ],
    [selectionMode],
  );

  const handleActionSelect = (value: ManageUsersActionType) => {
    if (value === "export") onExport?.();
    if (value === "access_policy") onOpenAccessPolicy?.();
    if (value === "select_users") onEnterSelectionMode?.();
    if (value === "exit_selection") onExitSelectionMode?.();
  };

  return (
    <div className={`${styles.controlsSection} ${className}`}>
      <DefaultControlRow gap={"1rem"} className={styles.customRow}>
        <AppUsersSearchInput value={searchQuery} onChange={setSearchQuery} />
        <div className={styles.toggleSection}>
          <ButtonLinkWithBadge
            variant="filled"
            scheme="white"
            size="md"
            badge={pendingRequestCount}
            showBadge={pendingRequestCount > 0}
            leftIcon={TbMail}
            iconOnly={isTabletSmallDown}
            to={CompleteAdminManageUserPaths.REQUESTS}
          >
            {isTabletSmallDown ? undefined : "Solicitações"}
          </ButtonLinkWithBadge>

          <ButtonLink
            variant="filled"
            scheme="white"
            size="md"
            leftIcon={TbTrash}
            iconOnly={isTabletSmallDown}
            to={CompleteAdminManageUserPaths.BIN}
          >
            {isTabletSmallDown ? undefined : "Lixeira"}
          </ButtonLink>

          {/* Botão de remover selecionados — visível apenas no selectionMode com ao menos 1 item */}
          {selectionMode && selectionCount > 0 && (
            <Button
              variant="filled"
              scheme="danger"
              size="md"
              leftIcon={TbTrash}
              onClick={onBulkDelete}
            >
              {isTabletSmallDown
                ? `(${selectionCount})`
                : `Remover (${selectionCount})`}
            </Button>
          )}

          <Button
            variant={"filled"}
            scheme="admin"
            size="md"
            leftIcon={TbUserPlus}
            onClick={onCreateUser}
          >
            Criar Novo
          </Button>

          <ActionDropdown
            actions={manageUsersActions}
            onSelect={handleActionSelect}
            buttonVariant="outline"
            buttonScheme="neutral"
            icon={LuEllipsisVertical}
            iconSize={18}
            ariaLabel="Mais ações"
            dropdownMaxWidth={220}
            disabled={isExporting}
            iconOnly
            showChevron={false}
          />
        </div>
      </DefaultControlRow>

      <DefaultControlRow>
        <div className={styles.filterSection}>
          <AppUserStatusFilter
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />

          <Button
            variant={emailUnverifiedOnly ? "glass" : "outline"}
            scheme={emailUnverifiedOnly ? "admin" : "neutral"}
            size="md"
            leftIcon={TbMailExclamation}
            onClick={onToggleEmailUnverifiedOnly}
          >
            Emails não verificados
          </Button>
        </div>
      </DefaultControlRow>
    </div>
  );
};

export default ManageUsersControls;
