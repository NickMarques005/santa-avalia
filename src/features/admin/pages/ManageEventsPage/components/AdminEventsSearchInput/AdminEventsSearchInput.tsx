import React from "react";
import clsx from "clsx";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import { AdminEventsSearchInputProps } from "./types";
import styles from "./AdminEventsSearchInput.module.scss";

const AdminEventsSearchInput: React.FC<AdminEventsSearchInputProps> = ({
  value,
  onChange,
  placeholder = "Buscar eventos...",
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

export default AdminEventsSearchInput;
