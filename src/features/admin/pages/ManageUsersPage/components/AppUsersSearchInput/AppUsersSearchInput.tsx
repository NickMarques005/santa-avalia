import React from "react";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import { AppUsersSearchInputProps } from "./types";
import clsx from "clsx";
import styles from "./AppUsersSearchInput.module.scss";

const AppUsersSearchInput: React.FC<AppUsersSearchInputProps> = ({
  value,
  onChange,
  placeholder = "Buscar usuários...",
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

export default AppUsersSearchInput;
