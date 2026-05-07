import React from "react";
import clsx from "clsx";
import styles from "./BuilderSectionFooterCard.module.scss";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import { BuilderSectionFooterCardProps } from "./types";
import { useSortableItem } from "../../../../../hooks/ui/useSortableItem";
import { SectionEndAction } from "@/shared/types/features/form/form.types";
import { builderFooterSectionEndActionOptions } from "@/features/form-builder/constants/builder-footer-section-end-action.options";
import SectionWeightFooter from "../../scoring/SectionWeightFooter";

const BuilderSectionFooterCard: React.FC<BuilderSectionFooterCardProps> = ({
  id,
  sectionId,
  sectionNumber,
  isLastSection = false,
  endAction = "continue",
  onEndActionChange,
  themeColor = "blue",
  className,
  isDragOverlayComponent = false,
}) => {
  const { setNodeRef, style } = useSortableItem({
    id: id || `section-footer:${sectionId}`,
    axis: "y",
    disabled: isDragOverlayComponent,
  });

  const handleEndActionChange = (value: SectionEndAction) => {
    onEndActionChange?.(sectionId, value);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={clsx(styles.footerCard, className)}
      data-section-footer-id={sectionId}
    >
      {!isLastSection && (
        <div className={styles.endActionContainer}>
          <span className={styles.endActionLabel}>
            Após a seção {sectionNumber}
          </span>

          <SelectDropdown<SectionEndAction>
            options={builderFooterSectionEndActionOptions}
            selected={endAction}
            onChange={handleEndActionChange}
            placeholder="Selecionar ação"
            variant="none"
            containerDropdownStyle={{ flex: 1, maxWidth: "300px" }}
            toggleDropdownStyle={{ minWidth: "200px" }}
            dropdownClassName={clsx(themeColor && `theme-${themeColor}`)}
            dropdownOptionActiveClassName="theme-dropdown-option-active"
          />
        </div>
      )}

      {/* Section Weight Footer */}
      <SectionWeightFooter sectionId={sectionId} themeColor={themeColor} />
    </div>
  );
};

export default BuilderSectionFooterCard;
