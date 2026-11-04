import React from "react";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { useEventSaveAction } from "@/features/events/hooks/useEventSaveAction";
import type { ButtonScheme } from "@/shared/types/components/toggle.types";
import { IconToggleButtonSize } from "@/shared/components/controls/toggle/button/IconToggleButton/types";

interface SaveEventButtonProps {
  id: string;
  isSaved?: boolean;
  scheme?: ButtonScheme;
  size?: IconToggleButtonSize;
  iconSize?: number;
  className?: string;
}

const SaveEventButton: React.FC<SaveEventButtonProps> = ({
  id,
  isSaved,
  scheme = "white",
  size = "sm",
  iconSize = 16,
  className,
}) => {
  const { isSaved: active, toggleSave } = useEventSaveAction({ id, isSaved });

  return (
    <IconToggleButton
      icon={active ? FaBookmark : FaRegBookmark}
      iconSize={iconSize}
      ariaLabel={active ? "Remover dos salvos" : "Salvar evento"}
      active={active}
      onClick={toggleSave}
      scheme={scheme}
      variant={active ? "filled" : "outline"}
      size={size}
      className={className}
    />
  );
};

export default SaveEventButton;
