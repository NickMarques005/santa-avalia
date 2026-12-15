import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFormBuilderTheme } from "@/features/form-builder/contexts/FormBuilderThemeContext";
import styles from "./BuilderThemeSidebar.module.scss";
import ThemeSidebarHeader from "./components/ThemeSidebarHeader";
import ThemeSidebarColorContent from "./components/ThemeSidebarColorContent";
import { formThemeSidebarAnimationVariants } from "./constants/form-theme-sidebar.animations";
import ThemeSidebarFormHeaderContent from "./components/ThemeSidebarFormHeaderContent";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import CollaboratorStack from "@/shared/components/collaboration/CollaboratorStack";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";

const THEME_HEADER_BLOCK_ID = "theme-header";
const THEME_COLOR_BLOCK_ID = "theme-color";

const BuilderThemeSidebar: React.FC = () => {
  const {
    theme,
    isThemeSidebarOpen,
    setThemeColor,
    closeThemeSidebar,
    otherActiveActors,
    isSelfActive,
    entriesByObject,
    announceStart,
    announceStop,
  } = useFormBuilderTheme();

  return (
    <AnimatePresence>
      {isThemeSidebarOpen && (
        <motion.aside
          className={styles.sidebar}
          variants={formThemeSidebarAnimationVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <ThemeSidebarHeader
            onClose={closeThemeSidebar}
            presence={
              otherActiveActors.length > 0 && (
                <CollaboratorStack
                  otherActors={otherActiveActors}
                  isSelfActive={isSelfActive}
                  verb="também personalizando o tema"
                  size={18}
                />
              )
            }
          />
          <div className={styles.scrollContent}>
            <div
              onFocus={() => announceStart("theme-block", THEME_HEADER_BLOCK_ID)}
              onBlur={() => announceStop(THEME_HEADER_BLOCK_ID)}
            >
              {(entriesByObject.get(THEME_HEADER_BLOCK_ID) ?? []).length > 0 && (
                <ObjectPresenceBadge
                  entries={entriesByObject.get(THEME_HEADER_BLOCK_ID) ?? []}
                  labelRenderer={(entry) => `${entry.actor.name} está no cabeçalho`}
                />
              )}
              <ThemeSidebarFormHeaderContent />
            </div>
            <BaseDivider margin="1.5rem 0" />
            <div
              onFocus={() => announceStart("theme-block", THEME_COLOR_BLOCK_ID)}
              onBlur={() => announceStop(THEME_COLOR_BLOCK_ID)}
            >
              {(entriesByObject.get(THEME_COLOR_BLOCK_ID) ?? []).length > 0 && (
                <ObjectPresenceBadge
                  entries={entriesByObject.get(THEME_COLOR_BLOCK_ID) ?? []}
                  labelRenderer={(entry) => `${entry.actor.name} está mexendo na cor`}
                />
              )}
              <ThemeSidebarColorContent
                selectedColor={theme.color}
                onColorSelect={setThemeColor}
              />
            </div>
          </div>

        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default BuilderThemeSidebar;