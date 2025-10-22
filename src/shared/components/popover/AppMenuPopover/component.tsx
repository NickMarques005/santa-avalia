import React, { KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BasePopover from "@/shared/components/popover/BasePopover";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import styles from "./AppMenuPopover.module.scss";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { AppMenuPopoverProps } from "./types";
import appMenuOptionSections from "@/shared/constants/options/menu/app/AppPopoverMenu.options";
import { AppMenuOption } from "@/shared/types/ui/menu/app-popover-menu.types";
import { itemVariants, popoverVariants, sectionVariants } from "./constants/animations";
import IconWrapper from "../../icon/IconWrapper"; // seu wrapper genérico

const AppMenuPopover: React.FC<AppMenuPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  sections = appMenuOptionSections,
  userRole,
  onOptionClick,
  style,
  placement = "bottom-end",
}) => {
  const { navigateTo } = useNavigationHelper();
  const { user } = useUser();
  const effectiveRole = userRole ?? user?.role ?? null;

  const handleSelect = (opt: AppMenuOption) => {
    if (opt.external && opt.path) {
      window.open(opt.path, opt.target ?? "_blank");
    } else if (opt.path) {
      navigateTo(opt.path);
    }
    onOptionClick?.(opt.key);
    onClose();
  };

  const handleKeyDown = (e: KeyboardEvent, opt: AppMenuOption) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleSelect(opt);
    }
  };

  return (
    <BasePopover triggerRef={triggerRef} className={styles.popoverContainer} isOpen={isOpen} onClose={onClose} style={style} placement={placement}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.popoverCard}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={popoverVariants}
            role="menu"
            aria-label="Menu do aplicativo"
          >
            {/* HEADER: vermelho, ícone tipo vidro */}
            <div className={styles.headerRow}>
              <div className={styles.headerLeft}>
                <div className={styles.iconGlass} aria-hidden>
                  <BaseIcon name="FaCompass" size={22} color="#fff" />
                </div>
                <div className={styles.headerText}>
                  <div className={styles.title}>Explorar</div>
                  <div className={styles.subtitle}>Acesse áreas e recursos rapidamente</div>
                </div>
              </div>

              <button
                className={styles.headerAction}
                onClick={onClose}
                aria-label="Fechar menu"
                title="Fechar"
              >
                <BaseIcon name="IoMdClose" size={18} color="rgba(255,255,255,0.95)" />
              </button>
            </div>

            <div className={styles.sections}>
              {sections.map((section) => {
                const visibleItems = section.items.filter((it) =>
                  it.allowedRoles ? it.allowedRoles.includes(effectiveRole as string) : true
                );

                if (visibleItems.length === 0) return null;

                return (
                  <motion.div key={section.id} className={styles.section} variants={sectionVariants}>
                    {section.title && <div className={styles.sectionTitle}>{section.title}</div>}

                    <div className={styles.optionList} role="none">
                      {visibleItems.map((opt) => (
                        <motion.button
                          key={opt.key}
                          className={styles.optionButton}
                          variants={itemVariants}
                          onClick={() => handleSelect(opt)}
                          onKeyDown={(e) => handleKeyDown(e, opt)}
                          role="menuitem"
                          tabIndex={0}
                          title={opt.description ?? opt.label}
                        >
                          <div className={styles.optionIconWrap} aria-hidden>
                            {opt.icon ? (
                              <div className={styles.optionIconBg}>
                                <IconWrapper
                                  item={opt}
                                  isActive={false}
                                  size={16}
                                  color="rgba(11,15,20,0.6)"
                                  activeColor="#111"
                                />
                              </div>
                            ) : (
                              <BaseIcon name="FaRegSquare" size={16} color="rgba(11,15,20,0.55)" />
                            )}
                          </div>

                          <div className={styles.optionTextContainer}>
                            <span className={styles.optionLabel}>{opt.label}</span>
                            {opt.description && <span className={styles.optionDescription}>{opt.description}</span>}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className={styles.footerHint}>Pressione Esc para fechar • Navegação rápida</div>
          </motion.div>
        )}
      </AnimatePresence>
    </BasePopover>
  );
};

export default AppMenuPopover;