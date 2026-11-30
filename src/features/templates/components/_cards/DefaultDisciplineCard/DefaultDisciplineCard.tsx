import React from "react";
import styles from "./DefaultDisciplineCard.module.scss";
import clsx from "clsx";
import { DefaultDisciplineCardProps } from "./types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { MdSchool } from "react-icons/md";
import { FaPencil, FaTrash } from "react-icons/fa6";

const DefaultDisciplineCard: React.FC<DefaultDisciplineCardProps> = ({
  discipline,
  selected = false,
  disabled = false,
  onClick,
  onEdit,
  onDelete,
  className,
}) => {
  const menuOptions: ActionDropdownOption[] = [];
  if (onEdit) {
    menuOptions.push({
      value: "edit",
      label: "Editar",
      icon: FaPencil,
      onClick: onEdit,
    });
  }
  if (onDelete) {
    menuOptions.push({
      value: "delete",
      label: "Excluir",
      icon: FaTrash,
      onClick: onDelete,
      variant: "danger",
    });
  }
  return (
    <div
      className={clsx(
        styles.card,
        selected && styles.cardSelected,
        disabled && styles.cardDisabled,
        className,
      )}
      onClick={disabled ? undefined : onClick}
    >
      <div className={styles.leftSection}>
        <div className={styles.iconContainer}>
          <MdSchool size={24} color="#fff" />
        </div>

        <div className={styles.content}>
          <div className={styles.titleContainer}>
            <h3 className={styles.title} title={discipline.name}>
              {discipline.name}
            </h3>
            {discipline.description && (
              <p className={styles.description} title={discipline.description}>
                {discipline.description}
              </p>
            )}
          </div>
        </div>
      </div>

      {menuOptions.length > 0 && !disabled && (
        <div className={styles.rightSection}>
          <ActionDropdown
            iconOnly
            buttonVariant="ghost"
            buttonScheme="neutral"
            buttonSize="sm"
            radius="circle"
            showChevron={false}
            actions={menuOptions}
            ariaLabel="Menu de opções"
          />
        </div>
      )}
    </div>
  );
};

export default DefaultDisciplineCard;
