import React from "react";
import styles from "./AdminRequestControls.module.scss";
import { AdminRequestControlsProps } from "./types";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import DefaultControlRow from "@/shared/components/composition/row/DefaultControlRow";
import { invitationFilterOptions } from "@/shared/constants/options/dropdown/invitation/userInvitationFilterDropdown.options";
import { invitationSortOptions } from "@/shared/constants/options/dropdown/invitation/userInvitationSortDropdown.options";
import UserInvitationSearchInput from "../AdminRequestSearchInput";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import { useNavigate } from "react-router-dom";
import { LuArrowLeft, LuFilter } from "react-icons/lu";
import { requestStatusFilterOptions } from "@/features/admin/constants/requestStatusDropdown.constants";
import { MdSort } from "react-icons/md";

const AdminRequestControls: React.FC<AdminRequestControlsProps> = ({
  sortBy,
  onSortChange,
  filterBy,
  onFilterChange,
  statusFilter,
  onStatusFilterChange,
  searchQuery,
  onSearchChange,
  className = "",
}) => {
  const navigate = useNavigate();
  const handleGoBack = () => {
    navigate(CompleteAdminPaths.MANAGE_USERS);
  };

  return (
    <div className={`${styles.controls} ${className}`}>
      <DefaultControlRow gap="1rem">
        <div className={styles.filterSection}>
          <IconToggleButton
            icon={LuArrowLeft}
            iconSize={20}
            ariaLabel="Voltar"
            onClick={handleGoBack}
            variant="ghost"
            scheme="neutral"
            size="md"
          />
          <HorizontalScrollSlider>
            <div className={styles.filtersRow}>
              <SelectDropdown
                options={requestStatusFilterOptions}
                selected={statusFilter}
                onChange={onStatusFilterChange}
                labelText="Status:"
                dropdownMaxWidth={200}
                variant="blue"
              />
              <SelectDropdown
                options={invitationFilterOptions}
                selected={filterBy}
                onChange={onFilterChange}
                icon={LuFilter}
                labelText="Filtrar por:"
                dropdownMaxWidth={220}
                variant="blue"
              />
              <SelectDropdown
                options={invitationSortOptions}
                selected={sortBy}
                onChange={onSortChange}
                icon={MdSort}
                labelText="Ordenar por:"
                dropdownMaxWidth={200}
                variant="blue"
              />
            </div>
          </HorizontalScrollSlider>
        </div>
        <div className={styles.searchWrapper}>
          <UserInvitationSearchInput
            value={searchQuery}
            onChange={onSearchChange}
          />
        </div>
      </DefaultControlRow>
    </div>
  );
};

export default AdminRequestControls;