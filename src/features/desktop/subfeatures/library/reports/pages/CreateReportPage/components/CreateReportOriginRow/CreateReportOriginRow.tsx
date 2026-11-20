import React from "react";
import clsx from "clsx";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import type { ReportOriginRowItem } from "../../helpers/reportOriginRow.helpers";
import styles from "./CreateReportOriginRow.module.scss";

interface CreateReportOriginRowProps {
  item: ReportOriginRowItem;
  onClick?: () => void;
  // Ação à direita (ex.: "Alterar" no resumo do passo 0).
  trailing?: React.ReactNode;
}

// Uma origem do relatório (evento ou apresentação) — o item já vem traduzido por reportOriginRow.helpers.
const CreateReportOriginRow: React.FC<CreateReportOriginRowProps> = ({ item, onClick, trailing }) => {
  const FallbackIcon = item.fallbackIcon;
  const content = (
    <>
      <span className={styles.thumb}>{item.imageUrl ? <img src={item.imageUrl} alt="" /> : <FallbackIcon size={20} />}</span>
      <span className={styles.info}>
        <span className={styles.nameRow}>
          <span className={styles.name} title={item.name}>
            {item.name}
          </span>
          <EventResourceStatusBadge label={item.status.label} icon={item.status.icon} variant={item.status.variant} />
        </span>
        <span className={styles.meta}>{item.meta}</span>
      </span>
    </>
  );

  return (
    <div className={clsx(styles.row, onClick && styles.clickable)}>
      {onClick ? (
        <button type="button" className={styles.main} onClick={onClick}>
          {content}
        </button>
      ) : (
        <div className={styles.main}>{content}</div>
      )}
      {trailing}
    </div>
  );
};

export default CreateReportOriginRow;
