import React from "react";
import clsx from "clsx";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import { CreateTemplateTypePopoverProps } from "./types";
import { CREATE_TEMPLATE_TYPE_CARDS } from "./constants";
import styles from "./CreateTemplateTypePopover.module.scss";

const CARD_GRADIENT_CLASS: Record<string, string> = {
  forms: styles.formCard,
  disciplines: styles.disciplineCard,
  reports: styles.reportCard,
};

const CreateTemplateTypePopover: React.FC<CreateTemplateTypePopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  onSelect,
}) => {
  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      className={styles.popoverContainer}
      placement="bottom-end"
    >
      <div className={styles.panel}>
        <div className={styles.cardsRow}>
          {CREATE_TEMPLATE_TYPE_CARDS.map(({ type, label, description, icon: Icon }) => (
            <button
              key={type}
              type="button"
              className={clsx(styles.card, CARD_GRADIENT_CLASS[type])}
              onClick={() => onSelect(type)}
            >
              <span className={styles.cardSheen} />
              <Icon className={styles.cardIcon} />
              <h3 className={styles.cardTitle}>{label}</h3>
              <p className={styles.cardDescription}>{description}</p>
            </button>
          ))}
        </div>
      </div>
    </BasePopover>
  );
};

export default CreateTemplateTypePopover;
