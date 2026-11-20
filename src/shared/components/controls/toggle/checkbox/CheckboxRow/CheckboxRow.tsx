import { useState } from "react";
import clsx from "clsx";
import styles from "./CheckboxRow.module.scss";
import { CheckboxRowProps } from "./types";

const CheckboxRow: React.FC<CheckboxRowProps> = ({
  id,
  label,
  hint,
  description,
  checked,
  onChange,
  variant = "default",
  disabled = false,
  avatarUrl,
  avatarFallbackIcon: AvatarFallbackIcon,
  avatarThemeColor,
  accentColor,
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const showAvatar = !!avatarUrl || !!AvatarFallbackIcon;
  const showImage = !!avatarUrl && !imageFailed;

  return (
    <label
      htmlFor={id}
      className={clsx(
        styles.checkboxRow,
        styles[variant],
        checked && styles.checked,
        disabled && styles.disabled,
      )}
      style={accentColor ? ({ "--checkbox-row-accent": accentColor } as React.CSSProperties) : undefined}
    >
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className={styles.hiddenInput}
      />

      <span className={styles.box} aria-hidden="true">
        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
          <polyline
            points="1,4 3.8,7 9,1"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      {showAvatar && (
        <span
          className={clsx(styles.avatar, avatarThemeColor && styles.themed)}
          style={
            avatarThemeColor
              ? ({ "--avatar-theme-color": avatarThemeColor } as React.CSSProperties)
              : undefined
          }
          aria-hidden="true"
        >
          {showImage ? (
            <img
              src={avatarUrl}
              alt=""
              onError={() => setImageFailed(true)}
            />
          ) : (
            AvatarFallbackIcon && <AvatarFallbackIcon size={16} />
          )}
        </span>
      )}

      <span className={styles.textGroup}>
        <span className={styles.label}>{label}</span>
        {hint && <span className={styles.hint}>{hint}</span>}
        {description && <span className={styles.description}>{description}</span>}
      </span>
    </label>
  );
};

export default CheckboxRow;