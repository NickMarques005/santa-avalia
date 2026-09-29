import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { LuEllipsisVertical, LuX } from "react-icons/lu";
import ComponentFixedWrapper from "@/shared/components/composition/wrapper/ComponentFixedWrapper";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import ControlTooltipWrapper from "@/shared/mui/components/tooltip/ControlTooltipWrapper";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { useHasPageScroll } from "@/shared/hooks/ui/useHasPageScroll";
import { FloatingVerticalActionToolbarProps } from "./types";
import styles from "./FloatingVerticalActionToolbar.module.scss";

const itemVariants = {
  initial: { opacity: 0, y: 10, scale: 0.9 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 10, scale: 0.9 },
};

const FloatingVerticalActionToolbar: React.FC<
  FloatingVerticalActionToolbarProps
> = ({
  actions,
  triggerLabel = "Mais ações",
  triggerIcon: TriggerIcon = LuEllipsisVertical,
  triggerScheme = "action",
  position = "bottom-right",
  hideWhenIdle = true,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hasPageScroll = useHasPageScroll(containerRef);

  const visibleActions = actions.filter((action) => !action.hidden);

  useClickOutsideComponent({
    componentRef: containerRef,
    triggerRef,
    onClickOutside: () => setIsOpen(false),
  });

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Fecha sozinho se a lista de ações esvaziar enquanto aberto (ex: troca
  // de aba com o painel ainda expandido).
  useEffect(() => {
    if (isOpen && visibleActions.length === 0) setIsOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleActions.length]);

  if (visibleActions.length === 0) return null;

  // Continua montado mesmo "escondido" (display: none em vez de retornar
  // null) — se desmontasse, containerRef nunca chegaria a existir no DOM e
  // useHasPageScroll não teria como achar o container rolável da página
  // pra decidir reexibir o gatilho (efeito só roda de novo no mount).
  const isHiddenWhenIdle = !isOpen && hideWhenIdle && !hasPageScroll;

  return (
    <ComponentFixedWrapper
      position={position}
      style={isHiddenWhenIdle ? { display: "none" } : undefined}
    >
      <div ref={containerRef} className={clsx(styles.root, className)}>
        {/* Precisa vir antes dos itens no DOM: em column-reverse o primeiro
            filho fica ancorado no início do eixo principal (embaixo), e os
            itens seguintes empilham por cima dele. */}
        <IconToggleButton
          ref={triggerRef}
          icon={isOpen ? LuX : TriggerIcon}
          ariaLabel={isOpen ? "Fechar menu de ações" : triggerLabel}
          title={isOpen ? "Fechar menu de ações" : triggerLabel}
          active={isOpen}
          scheme={triggerScheme}
          variant="filled"
          iconSize={22}
          size="lg"
          className={styles.trigger}
          onClick={() => setIsOpen((prev) => !prev)}
        />

        <AnimatePresence>
          {isOpen &&
            visibleActions.map((action, index) => (
              <motion.div
                key={action.value}
                variants={itemVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.16, delay: index * 0.03, ease: "easeOut" }}
              >
                <ControlTooltipWrapper title={action.label} placement="left">
                  <IconToggleButton
                    icon={action.icon}
                    ariaLabel={action.label}
                    title={action.label}
                    disabled={action.disabled}
                    scheme={action.scheme ?? "neutral"}
                    variant="filled"
                    size="lg"
                    onClick={() => {
                      action.onClick();
                      setIsOpen(false);
                    }}
                  />
                </ControlTooltipWrapper>
              </motion.div>
            ))}
        </AnimatePresence>
      </div>
    </ComponentFixedWrapper>
  );
};

export default FloatingVerticalActionToolbar;
