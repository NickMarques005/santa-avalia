import type { BannerResourceAction } from "../../constants/bannerActions.constants";

export interface BannerActionsProps {
  // Só ícones (sem rótulo) — usado em telas pequenas
  iconOnly?: boolean;
  onShare: () => void;
  onResourceAction: (action: BannerResourceAction) => void;
}
