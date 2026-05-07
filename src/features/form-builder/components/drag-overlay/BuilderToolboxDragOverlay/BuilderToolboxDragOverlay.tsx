import React from "react";
import ToolboxItemPreview from "@/features/form-builder/pages/BuildFormMainPage/components/field-toolbox/ToolboxItemPreview/ToolboxItemPreview";
import styles from "./BuilderToolboxDragOverlay.module.scss";
import { BuilderToolboxDragOverlayProps } from "./types";
import clsx from "clsx";

const BuilderToolboxDragOverlay = React.forwardRef<
  HTMLDivElement,
  BuilderToolboxDragOverlayProps
>(({ label, icon, themeColor = "blue" }, ref) => {
  return (
    <div
      ref={ref}
      className={clsx(styles.overlay, themeColor && `theme-${themeColor}`)}
    >
      <ToolboxItemPreview label={label} icon={icon} themeColor={themeColor} />
    </div>
  );
});

BuilderToolboxDragOverlay.displayName = "BuilderToolboxDragOverlay";

export default BuilderToolboxDragOverlay;
