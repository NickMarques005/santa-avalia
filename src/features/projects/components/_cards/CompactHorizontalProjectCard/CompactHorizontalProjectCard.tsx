import React from "react";
import clsx from "clsx";
import styles from "./CompactHorizontalProjectCard.module.scss";
import { CompactHorizontalProjectCardProps } from "./types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { RiFolderOpenFill } from "react-icons/ri";
import { LuEye, LuPencil, LuTrash2 } from "react-icons/lu";

const statusLabels: Record<string, string> = {
  draft: "Rascunho",
  submitted: "Submetido",
  evaluated: "Avaliado",
  not_evaluated: "Não avaliado"
};

const statusColors: Record<string, string> = {
  draft: styles.statusDraft,
  submitted: styles.statusSubmitted,
  evaluated: styles.statusPresented,
  not_evaluated: styles.statusNotPresented
};

const CompactHorizontalProjectCard: React.FC<CompactHorizontalProjectCardProps> = ({
  project,
  className,
  onClick,
  onView,
  onEdit,
  onDelete
}) => {
  const hasImage = !!project.image?.url;
  const statusLabel = project.status ? statusLabels[project.status] : "—";
  const statusClass = project.status ? statusColors[project.status] : "";
  const menuOptions: ActionDropdownOption[] = [];
  if (onView) {
    menuOptions.push({
      value: "view",
      label: "Visualizar",
      icon: LuEye,
      onClick: onView
    });
  }
  if (onEdit) {
    menuOptions.push({
      value: "edit",
      label: "Editar",
      icon: LuPencil,
      onClick: onEdit
    });
  }
  if (onDelete) {
    menuOptions.push({
      value: "delete",
      label: "Excluir",
      icon: LuTrash2,
      onClick: onDelete,
      variant: "danger"
    });
  }

  return <div className={clsx(styles.card, className)} onClick={onClick}>
      <div className={styles.leftSection}>
        <div className={styles.imageContainer}>
          {hasImage ? <img src={project.image!.url!} alt={project.name} className={styles.projectImage} /> : <div className={styles.iconPlaceholder}>
              <RiFolderOpenFill size={24} color="white" />
            </div>}
        </div>

        <div className={styles.content}>
          <div className={styles.titleContainer}>
            <h3 className={styles.title} title={project.name}>
              {project.name}
            </h3>
            {project.description && <p className={styles.description} title={project.description}>
                {project.description}
              </p>}
          </div>

          <div className={clsx(styles.statusBadge, statusClass)}>
            {statusLabel}
          </div>
        </div>
      </div>

      {menuOptions.length > 0 && <div className={styles.rightSection}>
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
        </div>}
    </div>;
};
export default CompactHorizontalProjectCard;