import React from "react";
import BuilderDropIndicator from "../../../../components/drop/BuilderDropIndicator";
import { BuilderSortableWrapperProps } from "./types";
import { useSortableItem } from "@/features/form-builder/hooks/ui/useSortableItem";

const BuilderSortableWrapper: React.FC<BuilderSortableWrapperProps> = ({
  id,
  children,
  theme,
  isSection = false,
  showDropIndicator = false,
  axis = "y",
}) => {
  const { setNodeRef, style, isDragging } = useSortableItem({
    id,
    axis,
  });

  return (
    <>
      {showDropIndicator && (
        <BuilderDropIndicator formTheme={theme} isSection={isSection} />
      )}

      <div
        ref={setNodeRef}
        style={{
          ...style,
          opacity: isDragging ? 0.3 : 1,
        }}
      >
        {children}
      </div>
    </>
  );
};

export default BuilderSortableWrapper;
