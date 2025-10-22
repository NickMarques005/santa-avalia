import React, { KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BasePopover from "@/shared/components/popover/BasePopover";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import styles from "./PublicMenuPopover.module.scss";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { PublicMenuPopoverProps } from "./types";
import publicMenuOptions from "@/shared/constants/options/menu/app/PublicPopoverMenu.options";
import { itemVariants, popoverVariants } from "./constants/animations";
import IconWrapper from "../../icon/IconWrapper";

const PublicMenuPopover: React.FC<PublicMenuPopoverProps> = ({
    isOpen,
    onClose,
    triggerRef,
    items = publicMenuOptions,
    userRole,
    onOptionClick,
    style,
    placement = "bottom-end",
}) => {
    const { navigateTo } = useNavigationHelper();
    const { user } = useUser();
    const effectiveRole = userRole ?? user?.role ?? null;

    const handleSelect = (opt: typeof items[number]) => {
        if (opt.external && opt.path) {
            window.open(opt.path, opt.target ?? "_blank");
        } else if (opt.path) {
            navigateTo(opt.path);
        }
        onOptionClick?.(opt.key);
        onClose();
    };

    const handleKeyDown = (e: KeyboardEvent, opt: typeof items[number]) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleSelect(opt);
        }
    };

    const visibleItems = items.filter((it) =>
        it.allowedRoles ? it.allowedRoles.includes(effectiveRole as string) : true
    );

    return (
        <BasePopover
            triggerRef={triggerRef}
            isOpen={isOpen}
            onClose={onClose}
            style={style}
            className={styles.popoverContainer}
            placement={placement}>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className={styles.popoverCard}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={popoverVariants}
                        role="menu"
                        aria-label="Menu público"
                    >
                        <div className={styles.headerRow}>
                            <div className={styles.headerLeft}>
                                <div className={styles.iconGlass} aria-hidden>
                                    <BaseIcon name="FaGlobe" size={22} color="#fff" />
                                </div>
                                <div className={styles.headerText}>
                                    <div className={styles.title}>Público</div>
                                    <div className={styles.subtitle}>Acesse seções públicas.</div>
                                </div>
                            </div>

                            <button
                                className={styles.headerAction}
                                onClick={onClose}
                                aria-label="Fechar menu público"
                                title="Fechar"
                            >
                                <BaseIcon name="IoMdClose" size={18} color="rgba(255,255,255,0.95)" />
                            </button>
                        </div>

                        <div className={styles.sections}>
                            <div className={styles.section}>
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
                            </div>
                        </div>

                        <div className={styles.footerHint}>Pressione Esc para fechar</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </BasePopover>
    );
};

export default PublicMenuPopover;
