import React, { useState, useCallback, useMemo } from "react";
import styles from "./ActionPanel.module.scss";
import { ActionPanelProps } from "./types";
import { FaChevronRight } from "react-icons/fa6";

const normalizeVariant = (v?: ActionPanelProps["variant"]) => {
  if (!v) return "default";
  switch (v) {
    case "red":
    case "blue":
    case "purple":
    case "green":
    case "orange":
    case "cyan":
      return v;
    default:
      return "default";
  }
};

const ActionPanel: React.FC<ActionPanelProps> = ({
  title,
  description,
  icon: Icon,
  iconSize = 20,
  variant = "default",
  iconContainer: explicitIconContainer,
  smallContent,
  mode = "action",
  defaultActive = false,
  active: controlledActive,
  onChange,
  onClick,
  onNavigate,
  href,
  className,
  disabled = false,
  children,
  ariaLabel,
}) => {
  const normalizedVariant = useMemo(() => normalizeVariant(variant), [variant]);
  const isControlled = typeof controlledActive === "boolean";
  const [internalActive, setInternalActive] = useState(defaultActive);
  const active = isControlled ? controlledActive! : internalActive;

  const handleActivate = useCallback(() => {
    if (disabled) return;
    if (mode === "action") {
      onClick?.();
      return;
    }
    if (mode === "navigate") {
      if (onNavigate) onNavigate();
      else if (href) {
        window.location.href = href;
      }
      return;
    }
    const next = !active;
    if (!isControlled) setInternalActive(next);
    onChange?.(next);
  }, [
    mode,
    onClick,
    onNavigate,
    href,
    active,
    isControlled,
    onChange,
    disabled,
  ]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleActivate();
    }
  };

  const rootRole =
    mode === "toggle" ? "button" : mode === "navigate" ? "link" : "button";
  const hasIconContainer =
    typeof explicitIconContainer === "boolean"
      ? explicitIconContainer
      : normalizedVariant !== "default";

  return (
    <div
      className={[
        styles.container,
        styles[`variant-${normalizedVariant}`],
        active ? styles.active : "",
        disabled ? styles.disabled : "",
        className || "",
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={(e) => {
        const tag = (e.target as HTMLElement).tagName.toLowerCase();
        const interactive = [
          "button",
          "a",
          "input",
          "select",
          "textarea",
        ].includes(tag);
        if (!interactive) handleActivate();
      }}
      onKeyDown={handleKeyDown}
      role={rootRole}
      tabIndex={disabled ? -1 : 0}
      aria-pressed={mode === "toggle" ? !!active : undefined}
      aria-disabled={disabled || undefined}
      aria-label={ariaLabel ?? title}
    >
      <div className={styles.headerWrapper}>
        <div className={styles.headerLeft}>
          {Icon && hasIconContainer ? (
            <div className={styles.iconContainer} aria-hidden>
              {Icon && <Icon size={iconSize} color={"#fff"} />}
            </div>
          ) : (
            Icon && <Icon size={iconSize} color={"#64748b"} />
          )}
          <div className={styles.headerText}>
            <h3 className={styles.title}>{title}</h3>
            {description && <p className={styles.description}>{description}</p>}
          </div>
        </div>

        <div className={styles.rightArea}>
          {smallContent && (
            <div className={styles.smallContent}>{smallContent}</div>
          )}
          <FaChevronRight size={14} color="#94a3b8" />
        </div>
      </div>

      {children && <div className={styles.content}>{children}</div>}
    </div>
  );
};

export default ActionPanel;
