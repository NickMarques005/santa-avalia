import React, { useState } from "react";
import { Menu, MenuItem, IconButton } from "@mui/material";
import styles from "./MuiMenuDropdown.module.scss";
import { MuiMenuDropdownProps, MuiMenuOption } from "./types";
import clsx from "clsx";
import { LuEllipsisVertical } from "react-icons/lu";

const MuiMenuDropdown: React.FC<MuiMenuDropdownProps> = ({
  options,
  triggerIcon: TriggerIcon = LuEllipsisVertical,
  triggerIconSize = 18,
  triggerIconColor = "#6b7280",
  disabled = false,
  onOpen,
  onClose,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
    onOpen?.();
  };
  const handleClose = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setAnchorEl(null);
    onClose?.();
  };
  const handleOptionClick = (e: React.MouseEvent, option: MuiMenuOption) => {
    e.stopPropagation();
    handleClose();
    option.onClick();
  };
  return (
    <>
      <IconButton
        onClick={handleClick}
        disabled={disabled}
        size="small"
        className={styles.triggerButton}
        aria-label="Menu de opções"
      >
        {TriggerIcon && (
          <TriggerIcon size={triggerIconSize} color={triggerIconColor} />
        )}
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        onClick={(e) => e.stopPropagation()}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        slotProps={{
          paper: {
            className: styles.menuPaper,
          },
        }}
      >
        {options.map((option, index) => {
          const isDanger = option.variant === "danger";
          const itemColor = isDanger ? "#b91c1c" : "#475569"; // vermelho mais acentuado para danger

          return (
            <MenuItem
              key={index}
              onClick={(e) => handleOptionClick(e, option)}
              disabled={option.disabled}
              className={clsx(styles.menuItem)}
              data-variant={option.variant}
              style={{
                color: itemColor,
              }}
            >
              {/* icon usa currentColor para seguir o texto */}
              {option.icon && option.icon && (
                <option.icon size={16} color="currentColor" />
              )}
              <span className={styles.menuItemLabel}>{option.label}</span>
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
};

export default MuiMenuDropdown;
