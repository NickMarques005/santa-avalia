import React, { useEffect, useMemo } from "react";
import ReactDOM from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useBuilderClipboardMenu } from "../../../../contexts/BuilderClipboardMenuContext";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import styles from "./BuilderClipboardMenu.module.scss";
import clsx from "clsx";
import { ClipboardMenuActionType } from "@/shared/types/form-builder/form-builder-clipboard.types";
import { useMenuPosition } from "@/shared/hooks/ui/menu/useMenuPosition";
import ActionDropdownSubmenu from "@/shared/components/overlay/dropdown/ActionDropdown/components/ActionDropdownSubmenu";
import { useSubmenuHandler } from "@/shared/hooks/ui/menu/useSubmenuHandler";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { LuChevronRight } from "react-icons/lu";

const BuilderClipboardMenu: React.FC = () => {
  const clipboardMenu = useBuilderClipboardMenu();

  // Refs do contexto
  const { menuRef } = clipboardMenu.refs;

  // Hook centralizado para gerenciar submenus
  const submenuHandler = useSubmenuHandler();
  const { state, moveToSectionBehavior, closeMenu, executeAction } =
    clipboardMenu;

  const { isOpen, position, actions } = state;

  useMemo(() => {
    if (!isOpen) return;

    // Registra refs para todas as ações que têm submenu
    actions.forEach((action) => {
      const hasSubmenu = action.submenu && action.submenu.length > 0;
      if (hasSubmenu) {
        submenuHandler.registerSubmenuRef(action.value);
      }
    });
  }, [isOpen, actions, submenuHandler]);

  const adjustedPosition = useMenuPosition({
    isOpen,
    initialPosition: position,
    menuRef,
    offset: 10,
  });

  // Hook de click outside com refs corretos
  useClickOutsideComponent({
    componentRef: menuRef,
    triggerRef: {
      current: null,
    },
    // Menu não tem trigger visual
    onClickOutside: () => {
      closeMenu();
      submenuHandler.closeSubmenu();
    },
    additionalRefs: [...submenuHandler.submenuRefs],
  });

  // Handler de escape
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (submenuHandler.activeSubmenu) {
          submenuHandler.closeSubmenu();
        } else if (moveToSectionBehavior.isOpen) {
          moveToSectionBehavior.close();
        } else {
          closeMenu();
        }
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, closeMenu, submenuHandler, moveToSectionBehavior]);
  const handleMouseEnter = (
    value: ClipboardMenuActionType,
    hasSubmenu: boolean,
  ) => {
    if (!hasSubmenu) {
      submenuHandler.closeSubmenu();
      return;
    }
    submenuHandler.openSubmenu(value);
  };
  const handleActionClick = (action: (typeof actions)[0]) => {
    if (action.disabled) return;
    const hasSubmenu = action.submenu && action.submenu.length > 0;
    if (hasSubmenu) {
      submenuHandler.toggleSubmenu(action.value);
    } else {
      executeAction(action.value);
      submenuHandler.closeSubmenu();
    }
  };

  if (!isOpen || !adjustedPosition) {
    return null;
  }

  return ReactDOM.createPortal(
    <AnimatePresence>
      <motion.div
        ref={menuRef}
        className={styles.menu}
        style={{
          position: "fixed",
          left: adjustedPosition.left,
          top: adjustedPosition.top,
        }}
        initial={{
          opacity: 0,
          scale: 0.95,
          y: -8,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          scale: 0.95,
          y: -8,
        }}
        transition={{
          duration: 0.15,
          ease: "easeOut",
        }}
        role="menu"
      >
        {actions.map((action, index) => {
          const hasSubmenu =
            (action.submenu && action.submenu.length > 0) || false;
          const isSubmenuActive = submenuHandler.isSubmenuActive(action.value);
          return (
            <div key={`${action.value}-${index}`}>
              <div
                ref={(el) => {
                  if (hasSubmenu) {
                    submenuHandler.setParentRef(action.value, el);
                  }
                }}
                className={clsx(
                  styles.menuItem,
                  action.variant === "danger" && styles.danger,
                  action.disabled && styles.disabled,
                  hasSubmenu && styles.hasSubmenu,
                  isSubmenuActive && styles.submenuActive,
                )}
                onClick={() => handleActionClick(action)}
                onMouseEnter={() => handleMouseEnter(action.value, hasSubmenu)}
                role="menuitem"
                tabIndex={action.disabled ? -1 : 0}
                aria-haspopup={hasSubmenu ? "menu" : undefined}
                aria-expanded={hasSubmenu && isSubmenuActive}
                onKeyDown={(e) => {
                  if (
                    !action.disabled &&
                    (e.key === "Enter" || e.key === " ")
                  ) {
                    e.preventDefault();
                    handleActionClick(action);
                  }
                }}
              >
                {action.icon && (
                  <action.icon
                    size={20}
                    color="currentColor"
                    className={styles.icon}
                  />
                )}
                <span className={styles.label}>{action.label}</span>
                {hasSubmenu && (
                  <LuChevronRight
                    size={20}
                    color="currentColor"
                    className={styles.submenuIndicator}
                  />
                )}
              </div>

              {hasSubmenu && isSubmenuActive && (
                <ActionDropdownSubmenu
                  ref={submenuHandler.registerSubmenuRef(action.value)}
                  options={action.submenu!}
                  onSelect={(value) => {
                    executeAction(value);
                    submenuHandler.closeSubmenu();
                  }}
                  parentRef={{
                    current: submenuHandler.getParentRef(action.value),
                  }}
                  onClose={() => {
                    submenuHandler.closeSubmenu();
                    closeMenu();
                  }}
                />
              )}

              {action.hasBottomDivider && index < actions.length - 1 && (
                <BaseDivider margin={"4px 0"} color="#e5e5e5" thickness="1px" />
              )}
            </div>
          );
        })}
      </motion.div>
    </AnimatePresence>,
    document.body,
  );
};

export default BuilderClipboardMenu;
