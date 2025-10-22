import React from "react";
import clsx from "clsx";
import { FiX } from "react-icons/fi";
import BaseModal from "../BaseModal/component";
import { ConfirmDialogModalProps, IconProps } from "./types";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { baseModalStyles } from "@shared-styles/components/modal";

const ConfirmDialogModal: React.FC<ConfirmDialogModalProps> = ({
  titleMessage = "Confirmação",
  description = "Tem certeza que deseja continuar?",
  cancelText = "Cancelar",
  confirmText = "Confirmar",
  onCancel,
  onConfirm,
  icon,
  iconSize = 32,
  iconColor,
}) => {
  const renderIcon = () => {
    if (!icon) return null;

    if (React.isValidElement<IconProps>(icon)) {
      const element = icon as React.ReactElement<IconProps>;
      return React.cloneElement<IconProps>(
        element,
        {
          ...element.props,
          size: iconSize,
          color: iconColor ?? element.props?.color,
        }
      );
    }

    return icon as React.ReactNode;
  };

  return (
    <BaseModal isBlocking={false} size="md" onClose={onCancel}>
      <div className={baseModalStyles.header}>
        <h3 className={clsx(baseModalStyles.title)}>{titleMessage}</h3>
        <button onClick={onCancel} className={baseModalStyles.closeButton} aria-label="Fechar">
          <FiX size={20} />
        </button>
      </div>

      <div className={baseModalStyles.content}>
        {icon ? (
          <div className={clsx(baseModalStyles.iconWrapper)}>
            {renderIcon()}
          </div>
        ) : null}

        <p className={baseModalStyles.message}>{description}</p>

        <div className={baseModalStyles.actions}>
          <SecondaryButton
            text={cancelText}
            onClick={onCancel}
            variant="simple"
          />
          <SecondaryButton
            text={confirmText}
            onClick={onConfirm}
            variant="default"
          />
        </div>
      </div>
    </BaseModal>
  );
};

export default ConfirmDialogModal;