import React, { useRef, useState } from "react";
import clsx from "clsx";
import type { Placement } from "@floating-ui/react";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import styles from "./PublicResourceHoverCards.module.scss";

interface ClickCardTriggerProps {
  children: React.ReactNode;
  content: React.ReactNode;
  width?: number;
  placement?: Placement;
  className?: string;
}

/** Clique (ou Enter) abre/fecha um BasePopover; clicar fora fecha. Sem hover, para listas densas de itens. */
const ClickCardTrigger: React.FC<ClickCardTriggerProps> = ({
  children,
  content,
  width = 300,
  placement = "bottom",
  className,
}) => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        ref={triggerRef}
        className={clsx(styles.trigger, className)}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={(e) => e.key === "Enter" && setIsOpen((open) => !open)}
      >
        {children}
      </div>

      <BasePopover
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        triggerRef={triggerRef}
        placement={placement}
        overflowEnabled={false}
        style={{ width }}
      >
        {content}
      </BasePopover>
    </>
  );
};

export default ClickCardTrigger;
