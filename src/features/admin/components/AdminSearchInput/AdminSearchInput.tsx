import React from "react";
import clsx from "clsx";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import { AdminSearchInputProps } from "./types";
import styles from "./AdminSearchInput.module.scss";

const AdminSearchInput: React.FC<AdminSearchInputProps> = ({
  value,
  onChange,
  placeholder = "Buscar...",
  className = "",
}) => {
  return (
    <div className={clsx(styles.searchContainer, className)}>
      <SearchDynamicInputField
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        variant="outlined"
        inputSize={"md"}
        showClear
      />
    </div>
  );
};

export default AdminSearchInput;
