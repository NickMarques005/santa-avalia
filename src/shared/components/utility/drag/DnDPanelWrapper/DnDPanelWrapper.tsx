import React from "react";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import DndSidePanel from "../DndSidePanel";
import DnDMobilePanel from "../DnDMobilePanel";
import { DnDPanelWrapperProps } from "./types";

// Escolhe entre DndSidePanel (coluna lateral, >isLaptopDown) e
// DnDMobilePanel (faixa presa a um canto da tela, isLaptopDown) — telas de
// drag-and-drop que hoje só usam DndSidePanel devem trocar para este
// wrapper em vez de tratar o breakpoint na mão.
const DnDPanelWrapper: React.FC<DnDPanelWrapperProps> = ({
  open,
  onClose,
  title,
  subtitle,
  icon,
  className,
  children,
  width,
  desktopPosition,
  topOffset,
  bottomOffset,
  rightOffset,
  mobileCorner,
  mobilePosition,
  mobileHeightVh,
  desktopMotionVariant,
  mobileMotionVariant,
}) => {
  const { isLaptopDown } = useResponsive();

  if (isLaptopDown) {
    return (
      <DnDMobilePanel
        open={open}
        onClose={onClose}
        title={title}
        subtitle={subtitle}
        icon={icon}
        className={className}
        corner={mobileCorner}
        position={mobilePosition}
        heightVh={mobileHeightVh}
        motionVariant={mobileMotionVariant}
      >
        {children}
      </DnDMobilePanel>
    );
  }

  return (
    <DndSidePanel
      open={open}
      onClose={onClose}
      title={title}
      subtitle={subtitle}
      icon={icon}
      className={className}
      width={width}
      position={desktopPosition}
      topOffset={topOffset}
      bottomOffset={bottomOffset}
      rightOffset={rightOffset}
      motionVariant={desktopMotionVariant}
    >
      {children}
    </DndSidePanel>
  );
};

export default DnDPanelWrapper;
