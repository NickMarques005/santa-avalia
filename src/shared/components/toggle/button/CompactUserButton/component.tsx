import React from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./CompactUserButton.module.scss"; // mantém o mesmo arquivo scss se quiser
import { CompactUserButtonProps } from "./types";
import { normalizeSize } from "@/shared/utils/ui/size/componentSize";
import type { DefaultComponentSizeDefinitions } from "@/shared/types/ui/size.types";

const CompactUserButton: React.FC<CompactUserButtonProps> = ({
  userName,
  accountImageUri,
  onToggle,
  size = "2.8rem",
  className,
  style,
  open,
  triggerRef,
}) => {
  const normalized = normalizeSize(size as number | string | DefaultComponentSizeDefinitions);
  const cssSize = normalized.css;
  const pxSize = normalized.px;

  const buttonRef = triggerRef as React.RefObject<HTMLButtonElement> | undefined;

  const iconSize = Math.max(12, Math.round(pxSize * 0.48));

  const rootStyle: React.CSSProperties = {
    width: cssSize,
    height: cssSize,
    padding: 0,
    ...style,
  };

  return (
    <button
      type="button"
      ref={buttonRef}
      className={clsx(styles.container, className, { [styles.open]: !!open })}
      onClick={onToggle}
      aria-label={`Abrir menu de ${userName ?? "usuário"}`}
      aria-expanded={!!open}
      style={rootStyle}
    >
      <div className={styles.avatar} aria-hidden>
        {accountImageUri ? (
          <img src={accountImageUri} className={styles.avatarImg} alt={userName ?? "Avatar"} />
        ) : (
          <span className={styles.iconWrap} aria-hidden>
            <BaseIcon name="FaUser" size={iconSize} color="currentColor" />
          </span>
        )}
      </div>
    </button>
  );
};

export default CompactUserButton;