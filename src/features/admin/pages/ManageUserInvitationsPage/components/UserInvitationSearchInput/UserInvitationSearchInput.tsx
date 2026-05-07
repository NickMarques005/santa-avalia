import React from "react";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import { UserInvitationSearchInputProps } from "./types";
import clsx from "clsx";
import styles from "./UserInvitationSearchInput.module.scss";

const UserInvitationSearchInput: React.FC<UserInvitationSearchInputProps> = ({
  value,
  onChange,
  placeholder = "Buscar convites...",
  className = "",
}) => {
  return (
    <div className={clsx(styles.searchContainer, className)}>
      <SearchDynamicInputField
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        variant="outlined"
        inputSize="md"
        showClear
      />
    </div>
  );
};

export default UserInvitationSearchInput;
