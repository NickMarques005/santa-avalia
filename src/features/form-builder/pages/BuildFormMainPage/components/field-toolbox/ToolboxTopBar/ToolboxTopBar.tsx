import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";
import styles from "./ToolboxTopBar.module.scss";
import { ToolboxTopBarProps } from "./types";
import { BUILDER_TOOLBOX_CATEGORIES } from "../../../../../constants/toolbox.categories.options";
import { BUILDER_TOOLBOX_FIELD_TOOLS } from "../../../../../constants/toolbox.field-tools.options";
import ToolboxItemMobile from "../ToolboxItemMobile";
import { useToolboxCategoryNavigation } from "./hooks/useToolboxCategoryNavigation";
import { useToolboxHeightAnimation } from "./hooks/useToolboxHeightAnimation";
import { topBarContainerAnimationVariants } from "./constants/topBarContainerAnimation.variants";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { TbX } from "react-icons/tb";

const ToolboxTopBar: React.FC<ToolboxTopBarProps> = ({
  onAddField,
  onClose,
}) => {
  const {
    activeCategory,
    selectCategory,
    goToNextCategory,
    goToPreviousCategory,
    clearCategory,
  } = useToolboxCategoryNavigation();
  const { containerRef, contentHeight } =
    useToolboxHeightAnimation(!!activeCategory);
  const handleCategoryClick = (categoryId: string) => {
    selectCategory(categoryId);
  };
  const handleAddField = (fieldType: FormQuestionType) => {
    onAddField(fieldType);
  };

  const activeCategoryData = BUILDER_TOOLBOX_CATEGORIES.find(
    (cat) => cat.id === activeCategory,
  );
  const filteredFields = activeCategory
    ? BUILDER_TOOLBOX_FIELD_TOOLS.filter(
        (field) => field.category === activeCategory,
      )
    : [];

  return (
    <motion.div
      className={styles.topBarContainer}
      animate={{
        height: contentHeight,
      }}
      transition={{
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1],
      }}
    >
      {onClose && !activeCategory && (
        <button
          type="button"
          className={styles.dismissButton}
          onClick={onClose}
          aria-label="Fechar barra de campos"
          title="Fechar barra de campos"
        >
          <TbX size={14} color="currentColor" />
        </button>
      )}

      <div ref={containerRef} className={styles.contentWrapper}>
        <AnimatePresence mode="wait">
          {!activeCategory ? (
            <motion.div
              key="category-view"
              className={styles.categoryBar}
              variants={topBarContainerAnimationVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <HorizontalScrollSlider buttonVariant="ghost">
                <div className={styles.categoryPills}>
                  {BUILDER_TOOLBOX_CATEGORIES.map((category) => (
                    <button
                      key={category.id}
                      className={styles.categoryPill}
                      onClick={() => handleCategoryClick(category.id)}
                    >
                      {category.icon && category.icon && (
                        <category.icon size={16} color="currentColor" />
                      )}
                      <span>{category.label}</span>
                    </button>
                  ))}
                </div>
              </HorizontalScrollSlider>
            </motion.div>
          ) : (
            <motion.div
              key="fields-view"
              className={styles.fieldsPanel}
              variants={topBarContainerAnimationVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <div className={styles.fieldsPanelHeader}>
                <button
                  className={styles.navButton}
                  onClick={goToPreviousCategory}
                  aria-label="Categoria anterior"
                  title="Categoria anterior"
                >
                  <LuChevronLeft size={20} color="currentColor" />
                </button>

                <div className={styles.headerCenter}>
                  {activeCategoryData?.icon && activeCategoryData.icon && (
                    <activeCategoryData.icon size={18} color="currentColor" />
                  )}
                  <span className={styles.headerTitle}>
                    {activeCategoryData?.label}
                  </span>
                </div>

                <button
                  className={styles.navButton}
                  onClick={goToNextCategory}
                  aria-label="Próxima categoria"
                  title="Próxima categoria"
                >
                  <LuChevronRight size={20} color="currentColor" />
                </button>

                <button
                  className={styles.closeButton}
                  onClick={clearCategory}
                  aria-label="Voltar para categorias"
                  title="Voltar para categorias"
                >
                  <TbX size={20} color="currentColor" />
                </button>
              </div>

              <HorizontalScrollSlider buttonVariant="ghost">
                <div className={styles.fieldsGrid}>
                  {filteredFields.map((field) => (
                    <ToolboxItemMobile
                      key={field.type}
                      type={field.type}
                      label={field.label}
                      icon={field.icon}
                      onAdd={() => handleAddField(field.type)}
                    />
                  ))}
                </div>
              </HorizontalScrollSlider>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default ToolboxTopBar;
