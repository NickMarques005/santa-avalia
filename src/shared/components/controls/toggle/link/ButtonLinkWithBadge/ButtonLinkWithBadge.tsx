import { forwardRef } from "react";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import BadgeWrapper from "@/shared/components/primitives/badge/BadgeWrapper";
import { ButtonLinkWithBadgeProps } from "./types";

const ButtonLinkWithBadge = forwardRef<HTMLAnchorElement, ButtonLinkWithBadgeProps>(
  (
    {
      badge,
      badgePosition = "top-right",
      showBadge = true,
      maxBadgeCount = 99,
      badgeClassName,
      ...linkProps
    },
    ref,
  ) => {
    return (
      <BadgeWrapper
        badge={badge}
        position={badgePosition}
        showBadge={showBadge}
        maxCount={maxBadgeCount}
        badgeClassName={badgeClassName}
      >
        <ButtonLink ref={ref} {...linkProps} />
      </BadgeWrapper>
    );
  },
);

ButtonLinkWithBadge.displayName = "ButtonLinkWithBadge";

export default ButtonLinkWithBadge;