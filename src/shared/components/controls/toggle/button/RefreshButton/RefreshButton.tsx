import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { IconToggleButtonProps } from "@/shared/components/controls/toggle/button/IconToggleButton/types";
import { LuRefreshCw } from "react-icons/lu";

type RefreshButtonProps = Omit<
  IconToggleButtonProps,
  "icon" | "ariaLabel" | "spinOnLoading"
> & {
  ariaLabel?: string;
};

const RefreshButton = ({
  ariaLabel = "Atualizar",
  iconSize = 18,
  size = "md",
  variant = "ghost",
  scheme = "neutral",
  radius = "circle",
  ...rest
}: RefreshButtonProps) => {
  return (
    <IconToggleButton
      icon={LuRefreshCw}
      ariaLabel={ariaLabel}
      title={ariaLabel}
      iconSize={iconSize}
      size={size}
      variant={variant}
      scheme={scheme}
      radius={radius}
      spinOnLoading
      {...rest}
    />
  );
};

export default RefreshButton;
