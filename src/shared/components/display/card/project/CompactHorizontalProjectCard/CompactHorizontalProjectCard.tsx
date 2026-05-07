import React, { ReactNode } from "react";
import clsx from "clsx";
import styles from "./CompactHorizontalProjectCard.module.scss";
import { CompactHorizontalProjectCardProps } from "./types";
import { MuiMenuOption } from "@/shared/mui/components/menu/MuiMenuDropdown/types";
import MuiMenuDropdown from "@/shared/mui/components/menu/MuiMenuDropdown";
import { RiFolderOpenFill } from "react-icons/ri";
import { FaEye, FaPencil, FaTrash } from "react-icons/fa6";
const statusLabels: Record<string, string> = {
  draft: "Rascunho",
  submitted: "Submetido",
  presented: "Apresentado",
  not_presented: "Não Apresentado"
};
const statusColors: Record<string, string> = {
  draft: styles.statusDraft,
  submitted: styles.statusSubmitted,
  presented: styles.statusPresented,
  not_presented: styles.statusNotPresented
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
  const menuOptions: MuiMenuOption[] = [];
  if (onView) {
    menuOptions.push({
      label: "Visualizar",
      icon: <FaEye color="currentColor" />,
      onClick: onView
    });
  }
  if (onEdit) {
    menuOptions.push({
      label: "Editar",
      icon: <FaPencil color="currentColor" />,
      onClick: onEdit
    });
  }
  if (onDelete) {
    menuOptions.push({
      label: "Excluir",
      icon: <FaTrash color="currentColor" />,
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
          <MuiMenuDropdown options={menuOptions} />
        </div>}
    </div>;
};
export default CompactHorizontalProjectCard;