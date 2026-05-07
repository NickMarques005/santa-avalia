import React from "react";
import Switch from "@mui/material/Switch";
import { styled } from "@mui/material/styles";
import clsx from "clsx";
import { MuiSwitchButtonProps } from "./types";
import styles from "./MuiSwitchButton.module.scss";

// Configurações de tamanho para o switch
const SWITCH_SIZES = {
  small: {
    width: 36,
    height: 20,
    thumbSize: 14,
    padding: 3,
    translateX: 16,
  },
  medium: {
    width: 44,
    height: 26,
    thumbSize: 20,
    padding: 3,
    translateX: 18,
  },
  large: {
    width: 52,
    height: 32,
    thumbSize: 26,
    padding: 3,
    translateX: 20,
  },
} as const;

// Switch estilizado com gradiente dinâmico via props
const StyledSwitchButton = styled(Switch, {
  shouldForwardProp: (prop) =>
    prop !== "activeGradient" &&
    prop !== "inactiveTrackColor" &&
    prop !== "switchSize",
})<{
  activeGradient?: string;
  inactiveTrackColor?: string;
  switchSize: "small" | "medium" | "large";
}>(({ activeGradient, inactiveTrackColor, switchSize }) => {
  const sizeConfig = SWITCH_SIZES[switchSize];

  // Valores padrão
  const defaultGradient = "linear-gradient(135deg, #be123c, #f43f5e)";
  const defaultInactiveColor = "#E6E9EE";

  return {
    width: sizeConfig.width,
    height: sizeConfig.height,
    padding: 0,

    "& .MuiSwitch-switchBase": {
      padding: sizeConfig.padding,

      "&.Mui-checked": {
        transform: `translateX(${sizeConfig.translateX}px)`,
        color: "#fff",

        "& + .MuiSwitch-track": {
          background: activeGradient || defaultGradient,
          opacity: 1,
          border: 0,
        },
      },

      "&.Mui-disabled": {
        "& + .MuiSwitch-track": {
          opacity: 0.4,
        },
      },
    },

    "& .MuiSwitch-thumb": {
      boxShadow: "0 1px 2px rgba(2,6,23,0.2)",
      width: sizeConfig.thumbSize,
      height: sizeConfig.thumbSize,
      borderRadius: sizeConfig.thumbSize / 2,
      transition: "box-shadow 200ms ease",
    },

    "& .MuiSwitch-track": {
      borderRadius: sizeConfig.height / 2,
      backgroundColor: inactiveTrackColor || defaultInactiveColor,
      opacity: 1,
      transition: "background-color 200ms ease, opacity 200ms ease",
    },
  };
});

const MuiSwitchButton: React.FC<MuiSwitchButtonProps> = ({
  label,
  labelPlacement = "end",
  size = "medium",
  activeGradient,
  inactiveTrackColor,
  wrapperClassName,
  labelClassName,
  ...props
}) => {
  return (
    <label
      className={clsx(
        styles.switchWrapper,
        labelPlacement === "start" && styles.labelStart,
        labelPlacement === "end" && styles.labelEnd,
        wrapperClassName,
      )}
    >
      {label && (
        <span
          className={clsx(
            styles.switchLabel,
            size === "small" && styles.labelSmall,
            size === "medium" && styles.labelMedium,
            size === "large" && styles.labelLarge,
            labelClassName,
          )}
        >
          {label}
        </span>
      )}

      <StyledSwitchButton
        activeGradient={activeGradient}
        inactiveTrackColor={inactiveTrackColor}
        switchSize={size}
        {...props}
      />
    </label>
  );
};

export default MuiSwitchButton;
