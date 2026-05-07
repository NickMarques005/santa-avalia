import React from "react";
import clsx from "clsx";
import styles from "./CompactUserButton.module.scss";
import { CompactUserButtonProps } from "./types";
import { normalizeSize } from "@/shared/utils/ui/size/componentSize";
import type { DefaultComponentSizeDefinitions } from "@/shared/types/ui/size.types";
import { FaRegUser, FaUser } from "react-icons/fa";

const CompactUserButton: React.FC<CompactUserButtonProps> = ({
  userName,
  accountImageUri,
  onToggle,
  size = "2.8rem",
  className,
  style,
  open,
  triggerRef,
  mode = "light",
  isAdmin
}) => {
  const normalized = normalizeSize(
    size as number | string | DefaultComponentSizeDefinitions,
  );
  const cssSize = normalized.css;
  const pxSize = normalized.px;
  const buttonRef = triggerRef as
    | React.RefObject<HTMLButtonElement>
    | undefined;
  const iconSize = Math.max(12, Math.round(pxSize * 0.46));

  const rootStyle: React.CSSProperties = {
    width: cssSize,
    height: cssSize,
    padding: 0,
    ...style,
  };

  const UserIcon = open ? FaUser : FaRegUser;

  return (
    <button
      type="button"
      ref={buttonRef}
      className={clsx(
        styles.container,
        className,
        isAdmin && styles.customAdmin,
        styles[mode],
        {
          [styles.open]: !!open,
        },
      )}
      onClick={onToggle}
      aria-label={`Abrir menu de ${userName ?? "usuário"}`}
      aria-expanded={!!open}
      style={rootStyle}
    >
      <div className={styles.avatar} aria-hidden>
        {accountImageUri ? (
          <img
            src={accountImageUri}
            className={styles.avatarImg}
            alt={userName ?? "Avatar"}
          />
        ) : (
          <span className={styles.iconWrap} aria-hidden>
            <UserIcon size={iconSize} color="currentColor" />
          </span>
        )}
      </div>
    </button>
  );
};

export default CompactUserButton;
