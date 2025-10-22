import React from "react";
import Switch from "@mui/material/Switch";
import { styled } from "@mui/material/styles";
import clsx from "clsx";
import { MuiSwitchButtonProps } from "./types";
import styles from "./MuiSwitchButton.module.scss";

const StyledSwitchButton = styled(Switch)(() => ({
  width: 44,
  height: 26,
  padding: 0,
  "& .MuiSwitch-switchBase": {
    padding: 3,
    "&.Mui-checked": {
      transform: "translateX(18px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        background: "linear-gradient(135deg,#be123c,#f43f5e)",
        opacity: 1,
        border: 0,
      },
    },
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "0 1px 2px rgba(2,6,23,0.2)",
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  "& .MuiSwitch-track": {
    borderRadius: 26 / 2,
    backgroundColor: "#E6E9EE",
    opacity: 1,
  },
}));

const MuiSwitchButton: React.FC<MuiSwitchButtonProps> = ({
  label,
  labelPlacement = "end",
  size = "medium",
  ...props
}) => {
  return (
    <label
      className={clsx(
        styles.switchWrapper,
        labelPlacement === "start" && styles.labelStart,
        labelPlacement === "end" && styles.labelEnd
      )}
    >
      {label && (
        <span
          className={clsx(
            styles.switchLabel,
            size === "small" && styles.labelSmall,
            size === "medium" && styles.labelMedium
          )}
        >
          {label}
        </span>
      )}
      <StyledSwitchButton size={size} {...props} />
    </label>
  );
};

export default MuiSwitchButton;