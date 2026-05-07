import React from "react";
import styles from "./ManageUsersControls.module.scss";
import { ManageUsersControlsProps } from "./types";
import AppUserStatusFilter from "../AppUserStatusFilter";
import AppUsersSearchInput from "../AppUsersSearchInput";
import Button from "@/shared/components/controls/toggle/button/Button";
import DefaultControlRow from "@/shared/components/composition/row/DefaultControlRow";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { TbMail, TbTrash, TbUserPlus } from "react-icons/tb";
import { LuDownload, LuEllipsisVertical } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteAdminManageUserPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import ButtonLinkWithBadge from "@/shared/components/controls/toggle/link/ButtonLinkWithBadge";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

type ManageUsersActionType = "export";

const manageUsersActions: ActionDropdownOption<ManageUsersActionType>[] = [
  {
    label: "Exportar",
    value: "export",
    icon: LuDownload,
    variant: "default",
  },
];

const ManageUsersControls: React.FC<ManageUsersControlsProps> = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  className = "",
  onCreateUser,
  onExport,
  isExporting = false,
}) => {
  const { isTabletSmallDown } = useResponsive();

  const handleActionSelect = (value: ManageUsersActionType) => {
    if (value === "export") onExport?.();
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
            badge={4}
            leftIcon={TbMail}
            iconOnly={isTabletSmallDown}
            to={CompleteAdminManageUserPaths.INVITATIONS}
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
            variant="toggle-icon-light"
            icon={LuEllipsisVertical}
            iconSize={18}
            ariaLabel="Mais ações"
            dropdownMaxWidth={180}
            disabled={isExporting}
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
        </div>
      </DefaultControlRow>
    </div>
  );
};

export default ManageUsersControls;