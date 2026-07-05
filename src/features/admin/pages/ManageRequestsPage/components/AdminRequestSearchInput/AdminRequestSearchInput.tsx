import React from "react";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import { AdminRequestSearchInputProps } from "./types";
import clsx from "clsx";
import styles from "./AdminRequestSearchInput.module.scss";

const AdminRequestSearchInput: React.FC<AdminRequestSearchInputProps> = ({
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

export default AdminRequestSearchInput;
