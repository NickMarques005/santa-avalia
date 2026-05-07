import React from "react";
import BuilderSectionCard from "@/features/form-builder/pages/BuildFormMainPage/components/cards/BuilderSectionCard";
import styles from "./BuilderSectionDragOverlay.module.scss";
import { BuilderSectionDragOverlayProps } from "./types";
import clsx from "clsx";

const BuilderSectionDragOverlay = React.forwardRef<
  HTMLDivElement,
  BuilderSectionDragOverlayProps
>(({ section, themeColor = "blue" }, ref) => {
  return (
    <div
      ref={ref}
      className={clsx(styles.overlay, themeColor && `theme-${themeColor}`)}
    >
      <BuilderSectionCard
        id={`section:${section.id}`}
        sectionId={section.id}
        title={section.title}
        showSectionBadge={false}
        theme={themeColor}
        isDragOverlayComponent={true}
      />
    </div>
  );
});

BuilderSectionDragOverlay.displayName = "BuilderSectionDragOverlay";

export default BuilderSectionDragOverlay;
