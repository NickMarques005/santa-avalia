import React, { useState } from "react";
import styles from "./RequestDetailsBody.module.scss";
import { formatMessageTime } from "@/shared/utils/date/formatDate";
import {
  LuMail,
  LuUserCog,
  LuCalendarDays,
  LuClipboardList,
  LuChevronDown,
  LuChevronUp,
} from "react-icons/lu";
import { IconType } from "react-icons";
import { RequestData } from "@/shared/types/features/request/request.types";

const TYPE_ICON_MAP: Record<RequestData["type"], IconType> = {
  account_validation: LuMail,
  account_reactivation: LuMail,
  role_change: LuUserCog,
  event_access: LuCalendarDays,
  project_evaluation: LuClipboardList,
};

const TYPE_COLORS: Record<RequestData["type"], { bg: string; icon: string }> = {
  account_validation: { bg: "#2563eb", icon: "#fff" },
  account_reactivation: { bg: "#25eb85", icon: "#fff" },
  role_change: { bg: "#8b5cf6", icon: "#fff" },
  event_access: { bg: "#0891b2", icon: "#fff" },
  project_evaluation: { bg: "#d97706", icon: "#fff" },
};

interface ContextualDetail {
  label: string;
  value: string;
}

const getContextualDetails = (request: RequestData): ContextualDetail[] => {
  switch (request.type) {
    case "role_change":
      return request.requestedRole
        ? [{ label: "Cargo solicitado", value: request.requestedRole }]
        : [];

    case "event_access":
      return request.eventTitle
        ? [{ label: "Evento", value: request.eventTitle }]
        : [];

    case "project_evaluation": {
      const details: ContextualDetail[] = [];
      if (request.eventTitle)
        details.push({ label: "Evento", value: request.eventTitle });
      if (request.projectTitle)
        details.push({ label: "Projeto", value: request.projectTitle });
      if (request.formTitle)
        details.push({ label: "Formulário", value: request.formTitle });
      return details;
    }

    default:
      return [];
  }
};

interface RequestDetailsBodyProps {
  request: RequestData;
}

const RequestDetailsBody: React.FC<RequestDetailsBodyProps> = ({ request }) => {
  const [detailsOpen, setDetailsOpen] = useState(true);

  const TypeIcon = TYPE_ICON_MAP[request.type];
  const colors = TYPE_COLORS[request.type];
  const details = getContextualDetails(request);

  return (
    <div className={styles.body}>
      <div className={styles.emailCard}>
        <div className={styles.emailHeader} style={{ background: colors.bg }}>
          <div
            className={styles.iconWrapper}
            style={{ background: "rgba(255,255,255,0.18)" }}
          >
            <TypeIcon size={26} color={colors.icon} aria-hidden />
          </div>
        </div>

        <div className={styles.emailBody}>
          <p className={styles.message}>{request.message}</p>
        </div>

        <div className={styles.emailBodyFooter}>
          <span className={styles.sentLabel}>
            Enviado em{" "}
            {formatMessageTime(
              request.createdAt instanceof Date
                ? request.createdAt.toISOString()
                : request.createdAt,
            )}
          </span>
        </div>

        {details.length > 0 && (
          <div className={styles.emailFooter}>
            <button
              className={styles.detailsToggle}
              onClick={() => setDetailsOpen((v) => !v)}
              aria-expanded={detailsOpen}
            >
              <span>Detalhes da solicitação</span>
              {detailsOpen ? (
                <LuChevronUp size={13} />
              ) : (
                <LuChevronDown size={13} />
              )}
            </button>

            {detailsOpen && (
              <div className={styles.detailsGrid}>
                {details.map((item) => (
                  <div key={item.label} className={styles.detailItem}>
                    <span className={styles.detailLabel}>{item.label}</span>
                    <span className={styles.detailValue}>{item.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {request.reviewedBy && request.reviewedAt && (
          <div className={styles.cardFooter}>
            <div className={styles.reviewedContainer}>
              <span className={styles.reviewLabel}>Revisado por</span>
              <div className={styles.reviewRow}>
                <span className={styles.reviewName}>
                  {request.reviewedBy.name}
                </span>
                <span className={styles.reviewDot} />
                <span className={styles.reviewDate}>
                  {formatMessageTime(
                    request.reviewedAt instanceof Date
                      ? request.reviewedAt.toISOString()
                      : request.reviewedAt,
                  )}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {request.rejectionReason && (
        <div className={styles.rejectionCard}>
          <span className={styles.rejectionLabel}>
            Justificativa de rejeição
          </span>
          <p className={styles.rejectionText}>{request.rejectionReason}</p>
        </div>
      )}
    </div>
  );
};

export default RequestDetailsBody;
