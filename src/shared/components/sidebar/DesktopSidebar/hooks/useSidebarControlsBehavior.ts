import { useCallback, useRef, useState } from "react";

const HIDE_DELAY = 1200;

export const useSidebarControlsBehavior = () => {
    const [showSidebarControls, setShowSidebarControls] = useState(false);
  const hideTimerRef = useRef<number | null>(null);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleHide = useCallback(() => {
    clearHideTimer();
    hideTimerRef.current = window.setTimeout(() => {
      setShowSidebarControls(false);
      hideTimerRef.current = null;
    }, HIDE_DELAY);
  }, [clearHideTimer]);

  const handleMouseEnterSidebar = useCallback(() => {
    clearHideTimer();
    setShowSidebarControls(true);
  }, [clearHideTimer]);

  const handleMouseLeaveSidebar = useCallback(() => {
    scheduleHide();
  }, [scheduleHide]);

  const handleFocusWithin = useCallback(() => {
    clearHideTimer();
    setShowSidebarControls(true);
  }, [clearHideTimer]);

  const handleBlurWithin = useCallback(() => {
    scheduleHide();
  }, [scheduleHide]);

    return {
        handleBlurWithin,
        handleFocusWithin,
        handleMouseEnterSidebar,
        handleMouseLeaveSidebar,
        showSidebarControls,
    }
}