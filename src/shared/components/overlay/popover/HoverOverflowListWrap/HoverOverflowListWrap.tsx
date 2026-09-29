import { useRef } from "react";
import clsx from "clsx";
import styles from "./HoverOverflowListWrap.module.scss";
import { HoverOverflowListWrapProps } from "./types";
import OverflowListPopover from "@/shared/components/overlay/popover/OverflowListPopover";
import { useHoverPopover } from "@/shared/hooks/ui/popover/useHoverPopover";

/**
 * Wrap reutilizável pra badges tipo "+X" (Projetos, Responsáveis Acadêmicos,
 * Permissões, ...) — hover abre o popover em desktop (com ponte de hover
 * pro conteúdo — ver useHoverPopover), clique alterna em touch, mesmo
 * comportamento de HoverInfoIconWrap, mas pra lista de itens em vez de
 * ícone+texto único.
 */
function HoverOverflowListWrap<T>({
  children,
  items,
  getKey,
  renderItem,
  title,
  placement = "bottom-start",
  maxWidth,
  maxHeight,
  className,
  ariaLabel,
}: HoverOverflowListWrapProps<T>) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { isOpen, close, triggerHandlers, contentHandlers } = useHoverPopover();

  return (
    <>
      <button
        type="button"
        ref={triggerRef}
        className={clsx(styles.trigger, className)}
        {...triggerHandlers}
        aria-label={ariaLabel}
      >
        {children}
      </button>

      <OverflowListPopover
        isOpen={isOpen}
        onClose={close}
        triggerRef={triggerRef}
        items={items}
        getKey={getKey}
        renderItem={renderItem}
        title={title}
        placement={placement}
        maxWidth={maxWidth}
        maxHeight={maxHeight}
        onMouseEnter={contentHandlers.onMouseEnter}
        onMouseLeave={contentHandlers.onMouseLeave}
      />
    </>
  );
}

export default HoverOverflowListWrap;
