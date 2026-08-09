import React, { useRef, useState } from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LuChevronDown, LuChevronUp } from "react-icons/lu";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import styles from "./MuiMonthYearPicker.module.scss";
import { MuiMonthYearPickerProps } from "./types";

const fieldSx = {
  width: 0,
  height: 0,
  padding: 0,
  margin: 0,
  border: "none",
  visibility: "hidden",
  position: "absolute",
};

const MuiMonthYearPicker: React.FC<MuiMonthYearPickerProps> = ({
  value,
  onSelect,
  minDate,
  maxDate,
  disabled,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);

  const label = format(value, "MMMM 'de' yyyy", { locale: ptBR });

  return (
    <DatePicker
      value={value}
      onChange={(newVal) => {
        if (newVal) onSelect(newVal as Date);
      }}
      open={isOpen && !!anchorRef.current}
      onOpen={() => setIsOpen(true)}
      onClose={() => setIsOpen(false)}
      views={["year", "month"]}
      openTo="month"
      minDate={minDate}
      maxDate={maxDate}
      disabled={disabled}
      enableAccessibleFieldDOMStructure={false}
      slotProps={{
        popper: {
          anchorEl: () => anchorRef.current as HTMLElement,
          placement: "bottom-start",
        },
      }}
      slots={{
        textField: (params) => (
          <button
            ref={anchorRef}
            type="button"
            className={styles.trigger}
            disabled={disabled}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <span className={styles.triggerLabel}>{label}</span>
            {isOpen ? (
              <LuChevronUp size={16} className={styles.triggerIcon} />
            ) : (
              <LuChevronDown size={16} className={styles.triggerIcon} />
            )}
            <input
              {...params.inputProps}
              ref={params.inputRef}
              readOnly
              tabIndex={-1}
              style={fieldSx as React.CSSProperties}
            />
          </button>
        ),
      }}
    />
  );
};

export default MuiMonthYearPicker;
