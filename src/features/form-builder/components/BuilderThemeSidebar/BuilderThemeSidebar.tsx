import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFormBuilderTheme } from "@/features/form-builder/contexts/FormBuilderThemeContext";
import styles from "./BuilderThemeSidebar.module.scss";
import ThemeSidebarHeader from "./components/ThemeSidebarHeader";
import ThemeSidebarColorContent from "./components/ThemeSidebarColorContent";
import { formThemeSidebarAnimationVariants } from "./constants/form-theme-sidebar.animations";
import ThemeSidebarFormHeaderContent from "./components/ThemeSidebarFormHeaderContent";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";

const BuilderThemeSidebar: React.FC = () => {
  const { theme, isThemeSidebarOpen, setThemeColor, closeThemeSidebar } =
    useFormBuilderTheme();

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
          <ThemeSidebarHeader onClose={closeThemeSidebar} />
          <div className={styles.scrollContent}>
            <ThemeSidebarFormHeaderContent />
            <BaseDivider margin="1.5rem 0" />
            <ThemeSidebarColorContent
              selectedColor={theme.color}
              onColorSelect={setThemeColor}
            />
          </div>

        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default BuilderThemeSidebar;