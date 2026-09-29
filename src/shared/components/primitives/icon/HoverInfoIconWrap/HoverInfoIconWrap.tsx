import React, { useRef } from "react";
import clsx from "clsx";
import styles from "./HoverInfoIconWrap.module.scss";
import { HoverInfoIconWrapProps } from "./types";
import InfoPopover from "@/shared/components/overlay/popover/InfoPopover";
import { InfoPopoverScheme } from "@/shared/components/overlay/popover/InfoPopover/types";
import { useHoverPopover } from "@/shared/hooks/ui/popover/useHoverPopover";
import { ControlSize } from "@/shared/types/ui/control.types";

// Tamanho do ícone (px) por ControlSize — o diâmetro do wrap é resolvido via CSS (styles[`size-${size}`])
const ICON_SIZE_BY_CONTROL_SIZE: Record<ControlSize, number> = {
  xs: 11,
  sm: 14,
  md: 16,
  lg: 20,
};

/**
 * Ícone colorido reutilizável que revela um InfoPopover ao passar o mouse
 * (desktop, com ponte de hover pro conteúdo — ver useHoverPopover) ou ao
 * tocar (touch, via useIsTouchDevice). Clique no ícone também abre/fecha
 * (em qualquer dispositivo) e "pina" o popover, ignorando a ponte de hover
 * até um novo clique ou clique fora — necessário pra conteúdo alto o
 * bastante pra sobrepor o próprio ícone, onde a ponte de hover sozinha
 * pisca.
 */
const WHITE_SCHEMES = new Set(["outline-white", "glass-white"]);

const HoverInfoIconWrap: React.FC<HoverInfoIconWrapProps> = ({
  icon: Icon,
  scheme = "warning",
  popoverScheme,
  size = "md",
  title,
  description,
  placement = "top",
  maxWidth,
  ariaLabel,
  className,
}) => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { isOpen, isPinned, close, triggerHandlers, contentHandlers } =
    useHoverPopover();

  const resolvedPopoverScheme =
    popoverScheme ??
    (WHITE_SCHEMES.has(scheme) ? "neutral" : (scheme as InfoPopoverScheme));

  return (
    <>
      <button
        type="button"
        ref={triggerRef}
        className={clsx(
          styles.wrap,
          styles[`scheme-${scheme}`],
          styles[`size-${size}`],
          isOpen && isPinned && styles.active,
          className,
        )}
        {...triggerHandlers}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
      >
        <Icon size={ICON_SIZE_BY_CONTROL_SIZE[size]} color="currentColor" />
      </button>

      <InfoPopover
        isOpen={isOpen}
        onClose={close}
        triggerRef={triggerRef}
        icon={Icon}
        scheme={resolvedPopoverScheme}
        title={title}
        description={description}
        placement={placement}
        maxWidth={maxWidth}
        onMouseEnter={contentHandlers.onMouseEnter}
        onMouseLeave={contentHandlers.onMouseLeave}
      />
    </>
  );
};

export default HoverInfoIconWrap;
