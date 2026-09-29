import React from "react";
import { LuPaperclip } from "react-icons/lu";
import { TbFileTextSpark } from "react-icons/tb";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getFormStatusBadge } from "@/features/events/pages/edit/EditEventResourcesPages/EditFormResourcePage/constants/formBadge.config";
import { FormStatus } from "@/features/form/types/form.types";
import styles from "./FormAttachmentCard.module.scss";

export interface FormAttachmentCardProps {
  title: string;
  status: FormStatus;
  responsesCount?: number;
  formSnapshotUrl?: string;
  onClick?: () => void;
}

// Card de formulário anexado a um projeto — capa (snapshot ou fallback) com
// um badge de clipe no canto superior direito indicando "vinculado", título
// e sub-info (respostas) embaixo. Usado em "Formulários anexados" na página
// de detalhe do Projeto.
const FormAttachmentCard: React.FC<FormAttachmentCardProps> = ({
  title,
  status,
  responsesCount,
  formSnapshotUrl,
  onClick,
}) => {
  const badge = getFormStatusBadge(status);

  return (
    <button type="button" className={styles.card} onClick={onClick}>
      <div className={styles.coverWrap}>
        <AvatarWrap
          src={formSnapshotUrl}
          alt={title}
          icon={TbFileTextSpark}
          shape="banner"
          size={120}
          className={styles.cover}
        />
        <span className={styles.clipBadge} aria-label="Vinculado ao projeto">
          <LuPaperclip size={14} />
        </span>
      </div>

      <div className={styles.info}>
        <span className={styles.title}>{title}</span>
        <span className={styles.subInfo}>
          {typeof responsesCount === "number"
            ? `${responsesCount} ${responsesCount === 1 ? "resposta" : "respostas"}`
            : "Sem respostas ainda"}
        </span>
        <EventResourceStatusBadge label={badge.label} variant={badge.variant} icon={badge.icon} />
      </div>
    </button>
  );
};

export default FormAttachmentCard;
