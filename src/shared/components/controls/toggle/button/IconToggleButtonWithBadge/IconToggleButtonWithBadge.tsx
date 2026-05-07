import React from "react";
import IconToggleButton from "../IconToggleButton/IconToggleButton";
import { IconToggleButtonWithBadgeProps } from "./types";
import BadgeWrapper from "@/shared/components/primitives/badge/BadgeWrapper";

const IconToggleButtonWithBadge = React.forwardRef<HTMLButtonElement, IconToggleButtonWithBadgeProps>(
  (
    {
      badge,
      badgePosition = "top-right",
      showBadge = true,
      maxBadgeCount = 99,
      badgeClassName,
      ...buttonProps
    },
    ref
  ) => {
    return (
      <BadgeWrapper
        badge={badge}
        position={badgePosition}
        showBadge={showBadge}
        maxCount={maxBadgeCount}
        badgeClassName={badgeClassName}
      >
        <IconToggleButton ref={ref} {...buttonProps} />
      </BadgeWrapper>
    );
  }
);

IconToggleButtonWithBadge.displayName = "IconToggleButtonWithBadge";

export default IconToggleButtonWithBadge;