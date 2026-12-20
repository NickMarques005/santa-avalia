import React from "react";
import clsx from "clsx";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import { EventResourceActionType } from "@/features/events/constants/eventResourceActionDropdown.options";
import { CreateResourceTypePopoverProps } from "./types";
import { CREATE_RESOURCE_TYPE_CARDS } from "./constants";
import styles from "./CreateResourceTypePopover.module.scss";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";

const CARD_GRADIENT_CLASS: Record<EventResourceActionType, string> = {
  project: styles.projectCard,
  discipline: styles.disciplineCard,
  form: styles.formCard,
  report: styles.reportCard,
};

const CreateResourceTypePopover: React.FC<CreateResourceTypePopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  onSelect,
}) => {
  // "Formulário" só para quem edita formulários (Gerente ou acima)
  const { currentEvent } = useCurrentEditEvent();
  const { canManageForms } = useEventManagementPermissions(currentEvent?.event);
  const cards = CREATE_RESOURCE_TYPE_CARDS.filter((card) => card.type !== "form" || canManageForms);

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      placement="bottom-end"
    >
      <div className={styles.panel}>
        <div className={styles.cardsGrid}>
          {cards.map(({ type, label, description, icon: Icon }) => (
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

export default CreateResourceTypePopover;
