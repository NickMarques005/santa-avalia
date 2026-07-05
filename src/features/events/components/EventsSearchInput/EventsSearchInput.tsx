import React from "react";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import { EventsSearchInputProps } from "./types";
import styles from "./EventsSearchInput.module.scss";

const EventsSearchInput: React.FC<EventsSearchInputProps> = ({
  value,
  onChange,
  placeholder = "Buscar eventos...",
  className = "",
}) => {
  return (
    <div className={className}>
      <SearchDynamicInputField
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        variant="outlined"
        inputSize={"md"}
        showClear
        className={styles.inner}
      />
    </div>
  );
};

export default EventsSearchInput;
