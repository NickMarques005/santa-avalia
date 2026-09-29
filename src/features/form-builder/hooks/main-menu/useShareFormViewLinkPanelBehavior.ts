import { useCallback } from "react";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";

export const useShareFormViewLinkPanelBehavior = () => {
  const shareLinkPanel = useGenericToggle(false, "share-link-panel");

  const openShareLinkPanel = useCallback(() => {
    shareLinkPanel.open();
  }, [shareLinkPanel]);

  const closeShareLinkPanel = useCallback(() => {
    shareLinkPanel.close();
  }, [shareLinkPanel]);

  return { shareLinkPanel, openShareLinkPanel, closeShareLinkPanel };
};
