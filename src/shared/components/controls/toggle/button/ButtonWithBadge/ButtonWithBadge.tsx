import Button from "@/shared/components/controls/toggle/button/Button";
import { FC } from "react";
import BadgeWrapper from "@/shared/components/primitives/badge/BadgeWrapper";
import { ButtonWithBadgeProps } from "./types";

const ButtonWithBadge: FC<ButtonWithBadgeProps> = ({
  badge,
  badgePosition = "top-right",
  showBadge = true,
  maxBadgeCount = 99,
  badgeClassName,
  ...buttonProps
}) => {
  return (
    <BadgeWrapper
      badge={badge}
      position={badgePosition}
      showBadge={showBadge}
      maxCount={maxBadgeCount}
      badgeClassName={badgeClassName}
    >
      <Button {...buttonProps} />
    </BadgeWrapper>
  );
};

export default ButtonWithBadge;