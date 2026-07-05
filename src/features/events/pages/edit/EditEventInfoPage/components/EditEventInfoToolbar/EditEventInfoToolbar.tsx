import React from "react";
import styles from "./EditEventInfoToolbar.module.scss";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import EventStatusBadge from "@/shared/components/primitives/badge/EventStatusBadge";
import Button from "@/shared/components/controls/toggle/button/Button/Button";
import { LuPencil, LuExternalLink, LuPencilOff } from "react-icons/lu";
import { MdLink, MdAccessTime } from "react-icons/md";
import { TbCopy, TbFileExport, TbTrash } from "react-icons/tb";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { EventStatus } from "@/shared/types/features/event/event.structure.types";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { RiArchive2Line } from "react-icons/ri";

interface EditEventInfoToolbarProps {
  currentEvent: AcademicEvent;
  editing: boolean;
  onEditToggle: () => void;
  showEditButton: boolean;
}

type QuickActionValue = "duplicate" | "export" | "archive" | "delete";

const QUICK_ACTIONS: ActionDropdownOption<QuickActionValue>[] = [
  {
    value: "duplicate",
    label: "Duplicar evento",
    description: "Criar uma cópia deste evento",
    icon: TbCopy,
    variant: "default",
    hasBottomDivider: false,
  },
  {
    value: "export",
    label: "Exportar dados",
    description: "Baixar dados do evento em CSV",
    icon: TbFileExport,
    variant: "default",
    hasBottomDivider: true,
  },
  {
    value: "archive",
    label: "Arquivar evento",
    description: "Mover para a pasta de arquivos",
    icon: RiArchive2Line,
    variant: "warning",
  },
  {
    value: "delete",
    label: "Excluir evento",
    description: "Ação irreversível",
    icon: TbTrash,
    variant: "danger",
  },
];

const EditEventInfoToolbar: React.FC<EditEventInfoToolbarProps> = ({
  currentEvent,
  editing,
  onEditToggle,
  showEditButton,
}) => {
  const eventImageUrl = currentEvent.image?.url ?? null;
  const isPublished = !!currentEvent.isPublished;
  const statusKey = (currentEvent.status ??
    (isPublished ? "upcoming" : "draft")) as EventStatus;
  const slug = currentEvent.slug ? `/${currentEvent.slug}` : null;
  const updatedAt = currentEvent.updatedAt
    ? `Atualizado ${formatDateCompactLabel(currentEvent.updatedAt)}`
    : null;

  const handleQuickAction = (value: QuickActionValue) => {
    // handlers serão conectados às mutations reais
    console.log("quick action:", value);
  };

  const hasBadges = !isPublished || statusKey === "draft";

  return (
    <CustomWrapper variant="outlined">
      <div className={styles.infoRow}>
        <div className={styles.imageWrap}>
          {eventImageUrl ? (
            <img
              src={eventImageUrl}
              alt={currentEvent.name}
              className={styles.eventImg}
            />
          ) : (
            <div className={styles.imgPlaceholder} aria-hidden="true" />
          )}
        </div>

        <div className={styles.infoBlock}>
          <h1 className={styles.eventName}>{currentEvent.name}</h1>

          {slug && (
            <div className={styles.slugRow}>
              <MdLink size={14} color="#c31432" />
              <span className={styles.slug}>{slug}</span>
            </div>
          )}

          {currentEvent.shortDescription && (
            <p className={styles.shortDesc}>{currentEvent.shortDescription}</p>
          )}

          {hasBadges && (
            <div className={styles.badgesRow}>
              {!isPublished && (
                <span className={styles.badge} data-variant="draft">
                  Rascunho
                </span>
              )}
              {!isPublished && (
                <span className={styles.badge} data-variant="unpublished">
                  Não publicado
                </span>
              )}
            </div>
          )}

          {updatedAt && (
            <span className={styles.updatedAt}>
              <MdAccessTime size={13} />
              {updatedAt}
            </span>
          )}

          <div className={styles.actionsRow}>
            <div className={styles.actionsLeft}>
              {showEditButton && (
                <Button
                  leftIcon={editing ? LuPencilOff : LuPencil}
                  variant={editing ? "glass" : "filled"}
                  scheme="primary"
                  size="sm"
                  onClick={onEditToggle}
                >
                  {editing ? "Sair da edição" : "Editar informações"}
                </Button>
              )}
            </div>
            <div className={styles.actionsRight}>
              <Button
                leftIcon={LuExternalLink}
                variant="outline"
                scheme="neutral"
                size="sm"
              >
                Pré-visualizar
              </Button>
              <ActionDropdown
                actions={QUICK_ACTIONS}
                onSelect={handleQuickAction}
                ariaLabel="Mais ações"
                showChevron={false}
                radius="circle"
                dropdownMaxWidth={280}
                iconStyle="wrapped"
              />
            </div>
          </div>
        </div>
      </div>
      <EventStatusBadge status={statusKey} isPublished={isPublished} />
    </CustomWrapper>
  );
};

export default EditEventInfoToolbar;
