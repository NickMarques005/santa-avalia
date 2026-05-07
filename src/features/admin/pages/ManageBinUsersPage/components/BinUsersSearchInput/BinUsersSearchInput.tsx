import React from "react";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import { BinUsersSearchInputProps } from "./types";
import clsx from "clsx";
import styles from "./BinUsersSearchInput.module.scss";

const BinUsersSearchInput: React.FC<BinUsersSearchInputProps> = ({
  value,
  onChange,
  placeholder = "Buscar na lixeira...",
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

export default BinUsersSearchInput;