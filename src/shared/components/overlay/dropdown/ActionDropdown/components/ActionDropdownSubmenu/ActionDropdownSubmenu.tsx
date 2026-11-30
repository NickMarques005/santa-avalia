import { forwardRef, useState, useEffect } from "react";
import ReactDOM from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import clsx from "clsx";
import styles from "./ActionDropdownSubmenu.module.scss";
import { useSubmenuPosition } from "@/shared/hooks/ui/menu/useSubmenuPosition";
import { ActionDropdownSubmenuProps } from "./types";
const ActionDropdownSubmenu = forwardRef<HTMLDivElement, ActionDropdownSubmenuProps<string>>(({
  options,
  onSelect,
  parentRef,
  onClose,
  onPositionChange
}, ref) => {
  const [isMounted, setIsMounted] = useState(false);
  const {
    top,
    left,
    openLeft,
    isReady
  } = useSubmenuPosition({
    isOpen: isMounted,
    parentRef,
    submenuRef: ref as React.RefObject<HTMLDivElement>,
    // Usa ref externo
    offset: 2
  });
  useEffect(() => {
    // Garante que o componente está montado antes de calcular posição
    setIsMounted(true);
  }, []);
  useEffect(() => {
    if (isReady) {
      onPositionChange?.(openLeft);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReady, openLeft]);
  const handleSelect = (value: string, metadata?: Record<string, unknown>) => {
    onSelect(value, metadata);
    onClose();
  };
  return ReactDOM.createPortal(<AnimatePresence>
        {isMounted && <motion.div ref={ref} className={styles.submenuDropdown} style={{
      top,
      left,
      position: "fixed",
      visibility: isReady ? "visible" : "hidden"
    }} initial={{
      opacity: 0,
      x: openLeft ? 8 : -8
    }} animate={{
      opacity: isReady ? 1 : 0,
      x: 0
    }} exit={{
      opacity: 0,
      x: openLeft ? 8 : -8
    }} transition={{
      duration: 0.12
    }} role="menu">
            {options.map((option, index) => <div key={String(option.value)}>
                <div className={clsx(styles.dropdownOption, styles[`option_${option.variant || "default"}`], option.disabled && styles.disabled)} onClick={() => {
          if (!option.disabled) {
            handleSelect(option.value);
          }
        }} role="menuitem" tabIndex={option.disabled ? -1 : 0} onKeyDown={e => {
          if (!option.disabled && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            handleSelect(option.value);
          }
        }}>
                  {option.icon && <option.icon size={20} color="currentColor" style={{
            marginRight: 8
          }} />}
                  {option.label}
                </div>
                {option.hasBottomDivider && index < options.length - 1 && <BaseDivider margin="0.25rem 0" color="#e5e5e5" thickness="1px" />}
              </div>)}
          </motion.div>}
      </AnimatePresence>, document.body);
});
ActionDropdownSubmenu.displayName = "ActionDropdownSubmenu";

// forwardRef apaga o genérico; o cast devolve o tipo do valor (T) para quem usa.
export default ActionDropdownSubmenu as <T extends string>(
  props: ActionDropdownSubmenuProps<T> & React.RefAttributes<HTMLDivElement>,
) => React.ReactElement | null;