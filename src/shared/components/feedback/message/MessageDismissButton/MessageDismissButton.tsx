import React from "react";
import clsx from "clsx";
import { LuX } from "react-icons/lu";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import styles from "./MessageDismissButton.module.scss";

interface MessageDismissButtonProps {
  onClick: () => void;
  compact?: boolean;
  className?: string;
}

/** "X" das mensagens (Info/Alert/Hint): bem menor que o IconToggleButton padrão, no canto superior direito. */
const MessageDismissButton: React.FC<MessageDismissButtonProps> = ({ onClick, compact = false, className }) => (
  <IconToggleButton
    className={clsx(styles.dismiss, compact && styles.compact, className)}
    icon={LuX}
    iconSize={14}
    ariaLabel="Fechar mensagem"
    title="Fechar"
    scheme="neutral"
    variant="ghost"
    size="xxs"
    radius="circle"
    onClick={onClick}
  />
);

export default MessageDismissButton;
