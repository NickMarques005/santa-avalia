import React, { useState } from "react";
import { LuCircleHelp } from "react-icons/lu";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import type {
  IconToggleButtonProps,
  IconToggleButtonSize,
} from "@/shared/components/controls/toggle/button/IconToggleButton/types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import HelpDrawer from "../HelpDrawer";

const ICON_SIZE: Record<IconToggleButtonSize, number> = {
  xxs: 12,
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
  xl: 22,
  xxl: 24,
};

interface HelpButtonProps
  extends Pick<IconToggleButtonProps, "variant" | "scheme" | "radius" | "className"> {
  /** Slug do docConfig da página de ajuda desta tela. */
  slug: string;
  size?: IconToggleButtonSize;
  /** Tamanho no mobile (≤ mobile large); omitido = mesmo `size`. */
  mobileSize?: IconToggleButtonSize;
  ariaLabel?: string;
}

/** "?" das telas complexas; abre a doc da tela no HelpDrawer. */
const HelpButton: React.FC<HelpButtonProps> = ({
  slug,
  size = "md",
  mobileSize,
  variant = "outline",
  scheme = "neutral",
  radius = "circle",
  ariaLabel = "Ajuda sobre esta página",
  className,
}) => {
  const [open, setOpen] = useState(false);
  const { isMobileLargeDown } = useResponsive();
  const resolvedSize = (isMobileLargeDown && mobileSize) || size;

  return (
    <>
      <IconToggleButton
        icon={LuCircleHelp}
        iconSize={ICON_SIZE[resolvedSize]}
        ariaLabel={ariaLabel}
        title="Ajuda"
        onClick={() => setOpen(true)}
        variant={variant}
        scheme={scheme}
        radius={radius}
        size={resolvedSize}
        className={className}
      />
      <HelpDrawer open={open} onClose={() => setOpen(false)} slug={slug} />
    </>
  );
};

export default HelpButton;
