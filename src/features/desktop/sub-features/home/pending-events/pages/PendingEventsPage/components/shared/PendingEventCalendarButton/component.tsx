import ActionButton from "@/shared/components/toggle/button/ActionButton";
import { PendingEventCalendarButtonProps } from "./types";

const PendingEventCalendarButton = ({
  onClick,
  content,
  style,
  iconSize
}: PendingEventCalendarButtonProps) => {
  return (
    <ActionButton
      nameIcon="FaCalendarDays"
      iconSize={iconSize}
      content={content}
      onClick={onClick}
      variant="action-outline"
      style={style}
    />
  );
};

export default PendingEventCalendarButton;