import React from "react";
import clsx from "clsx";
import styles from "./BuilderSectionFooterCard.module.scss";
import { BuilderSectionFooterCardProps } from "./types";
import { useSortableItem } from "@/shared/hooks/ui/useSortableItem";
import SectionWeightFooter from "../../scoring/SectionWeightFooter";
import SectionFlowEditor from "../../logic/SectionFlowEditor";

const BuilderSectionFooterCard: React.FC<BuilderSectionFooterCardProps> = ({
  id,
  sectionId,
  sectionNumber,
  isLastSection = false,
  themeColor = "blue",
  className,
  isDragOverlayComponent = false,
}) => {
  const { setNodeRef, style } = useSortableItem({
    id: id || `section-footer:${sectionId}`,
    axis: "y",
    disabled: isDragOverlayComponent,
  });

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={clsx(styles.footerCard, className)}
      data-section-footer-id={sectionId}
    >
      {!isLastSection && (
        <div className={styles.endActionContainer}>
          <SectionFlowEditor
            sectionId={sectionId}
            sectionNumber={sectionNumber}
            themeColor={themeColor}
          />
        </div>
      )}

      {/* Section Weight Footer */}
      <SectionWeightFooter sectionId={sectionId} themeColor={themeColor} />
    </div>
  );
};

export default BuilderSectionFooterCard;
