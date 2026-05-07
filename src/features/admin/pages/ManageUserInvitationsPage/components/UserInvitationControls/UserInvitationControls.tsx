import React from "react";
import styles from "./UserInvitationControls.module.scss";
import { UserInvitationControlsProps } from "./types";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import DefaultControlRow from "@/shared/components/composition/row/DefaultControlRow";
import { invitationFilterOptions } from "@/shared/constants/options/dropdown/invitation/userInvitationFilterDropdown.options";
import { invitationSortOptions } from "@/shared/constants/options/dropdown/invitation/userInvitationSortDropdown.options";
import UserInvitationSearchInput from "../UserInvitationSearchInput";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import { useNavigate } from "react-router-dom";
import { FaFilter, FaArrowDownWideShort } from "react-icons/fa6";
import { LuArrowLeft } from "react-icons/lu";

const UserInvitationControls: React.FC<UserInvitationControlsProps> = ({
  sortBy,
  onSortChange,
  filterBy,
  onFilterChange,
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
                options={invitationFilterOptions}
                selected={filterBy}
                onChange={onFilterChange}
                icon={FaFilter}
                labelText="Filtrar por:"
                dropdownMaxWidth={220}
                variant={"blue"}
              />
              <SelectDropdown
                options={invitationSortOptions}
                selected={sortBy}
                onChange={onSortChange}
                icon={FaArrowDownWideShort}
                labelText="Ordenar por:"
                dropdownMaxWidth={200}
                variant={"blue"}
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

export default UserInvitationControls;
