import { Placement } from "@floating-ui/react";
import { IconType } from "react-icons";
import { InfoPopoverScheme } from "@/shared/components/overlay/popover/InfoPopover/types";
import { ControlSize } from "@/shared/types/ui/control.types";
import { AttentionMessage } from "@/shared/types/ui/attentionMessage.types";

export interface HoverManyInfoIconWrapProps {
  icon: IconType;
  scheme?: InfoPopoverScheme;
  size?: ControlSize;
  title: string;
  messages: AttentionMessage[];
  placement?: Placement;
  ariaLabel: string;
  className?: string;
}
