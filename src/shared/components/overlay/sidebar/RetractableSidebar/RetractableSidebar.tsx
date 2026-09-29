import React from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import DefaultDrawer from "@/shared/components/overlay/drawer/DefaultDrawer";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import { useEscapeKey } from "@/shared/hooks/ui/key/useEscapeKey";
import { useBreakpointDown } from "@/shared/hooks/ui/useBreakpointDown";
import ScreenSidePanel, {
  useScreenSidePanelSlot,
} from "@/shared/components/composition/screen/ScreenSidePanel";
import { OverlayLayerProvider } from "@/app/contexts/local/ui/OverlayLayerContext";
import { Z_INDEX } from "@/shared/styles/utils/z-index";
import styles from "./RetractableSidebar.module.scss";
import { RetractableSidebarProps } from "./types";

const SLIDE_SPRING = { type: "spring", stiffness: 260, damping: 30 } as const;

// Dropdowns/popovers dentro do sidebar precisam ficar acima dele
// ($z-index-sidebar / $z-index-drawer, ambos 410) — sem isso, overlays
// portados pra document.body (ex: FormSelectField) caem no z-index padrão
// (200, camada de dropdown comum) e renderizam atrás do próprio sidebar.
const SIDEBAR_DROPDOWN_Z_INDEX = Z_INDEX.sidebar + 10;

const RetractableSidebar: React.FC<RetractableSidebarProps> = ({
  open,
  onClose,
  title,
  subtitle,
  icon,
  iconSize,
  iconColor,
  size = "md",
  width = "420px",
  footer,
  footerAlignment = "right",
  ariaLabel,
  className,
  contentClassName,
  panelClassName,
  contained = false,
  mode,
  overlayBelow = "laptop",
  topOffset,
  onExited,
  compensateScrollbar = true,
  draggable = true,
  children,
}) => {
  const isBelowOverlayBreakpoint = useBreakpointDown(overlayBelow);
  const resolvedMode: "push" | "overlay" | null = !mode
    ? null
    : mode === "default"
      ? (isBelowOverlayBreakpoint ? "overlay" : "push")
      : mode;

  const widthPx = parseInt(width, 10) || 0;
  useScreenSidePanelSlot(resolvedMode === "push" && open, widthPx);

  // No modo contido/mode não há DefaultDrawer cuidando do ESC — trata aqui.
  useEscapeKey((contained || !!resolvedMode) && open, onClose);

  const body = (
    <OverlayLayerProvider zIndex={SIDEBAR_DROPDOWN_Z_INDEX}>
      <div className={clsx(styles.sidebar, className)}>
        <FloatingPanelHeader
          title={title}
          subtitle={subtitle}
          icon={icon}
          iconSize={iconSize}
          iconColor={iconColor}
          onClose={onClose}
          closeButtonVariant={"ghost"}
          size={size}
        />
        <FloatingPanelContent className={clsx(styles.content, contentClassName)}>
          {children}
        </FloatingPanelContent>
        {footer && <FloatingPanelFooter alignment={footerAlignment}>{footer}</FloatingPanelFooter>}
      </div>
    </OverlayLayerProvider>
  );

  if (resolvedMode) {
    return (
      <AnimatePresence onExitComplete={onExited}>
        {open && (
          <div>
            {resolvedMode === "overlay" && (
              <motion.div
                className={styles.slotOverlay}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={onClose}
                aria-hidden
              />
            )}
            <ScreenSidePanel
              role="dialog"
              aria-modal="true"
              aria-label={ariaLabel ?? title}
              topOffset={resolvedMode === "overlay" ? 0 : topOffset}
              width={width}
              compensateScrollbar={compensateScrollbar}
              className={clsx(
                styles.slotPanel,
                resolvedMode === "push" && styles.slotPanelPush,
                panelClassName
              )}
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={SLIDE_SPRING}
            >
              {body}
            </ScreenSidePanel>
          </div>
        )}
      </AnimatePresence>
    );
  }

  if (contained) {
    return (
      <AnimatePresence onExitComplete={onExited}>
        {open && (
          <div className={styles.containedRoot}>
            <motion.div
              className={styles.containedOverlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={onClose}
              aria-hidden
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={ariaLabel ?? title}
              className={styles.containedPanel}
              // min() com 100% impede o painel de estourar a largura do
              // container pai (ex: FloatingPanelContent) em telas menores —
              // mesma regra que o FloatingPanel já aplica
              style={{ width: `min(${width}, 100%)` }}
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={SLIDE_SPRING}
            >
              {body}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <DefaultDrawer
      open={open}
      onClose={onClose}
      side="right"
      width={width}
      variant="light"
      ariaLabel={ariaLabel ?? title}
      compensateScrollbar={compensateScrollbar}
      showDragHandle={false}
      draggable={draggable}
    >
      {body}
    </DefaultDrawer>
  );
};

export default RetractableSidebar;
