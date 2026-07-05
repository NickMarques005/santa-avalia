import React from "react";
import styles from "./RequestDetailsActions.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import {
  formatDateCompactLabel,
  formatMessageTime,
} from "@/shared/utils/date/formatDate";
import { RequestData } from "@/shared/types/features/request/request.types";
import { LuAlarmClock, LuCheck, LuX, LuAlarmClockOff } from "react-icons/lu";
import { getInitials } from "@/shared/utils/string/getInitials";
import clsx from "clsx";

interface RejectFormState {
  isOpen: boolean;
  reason: string;
  error: string;
  open: () => void;
  cancel: () => void;
  setReason: (v: string) => void;
  submit: () => Promise<void>;
}

interface RequestDetailsActionsProps {
  request: RequestData;
  onApprove: () => void;
  isApproving?: boolean;
  isRejecting?: boolean;
  rejectForm: RejectFormState;
}

const STATUS_RESOLVED_LABEL: Partial<Record<RequestData["status"], string>> = {
  approved: "aprovada",
  rejected: "rejeitada",
};

const RequestDetailsActions: React.FC<RequestDetailsActionsProps> = ({
  request,
  onApprove,
  isApproving,
  isRejecting,
  rejectForm,
}) => {
  // request é expirado se a data atual for maior que expiresAt ou se o backend já tiver marcado como expirado
  const isExpired =
    request.isExpired ||
    (request.expiresAt ? new Date(request.expiresAt) < new Date() : false);

  // request é resolvido se estiver aprovado ou rejeitado
  const isResolved =
    request.status === "approved" || request.status === "rejected";

  // Apenas pending não expirado permite ações
  const isActionable = request.status === "pending" && !isExpired;

  const reviewerInitials = request.reviewedBy
    ? getInitials(request.reviewedBy.name)
    : null;

  return (
    <div className={styles.actionsCard}>
      {isExpired ? (
        <div className={clsx(styles.statusBanner, styles.statusBannerExpired)}>
          <div className={styles.statusBannerIcon}>
            <LuAlarmClockOff size={18} />
          </div>
          <div className={styles.statusBannerText}>
            <span className={styles.statusBannerTitle}>
              Solicitação expirada
            </span>
            <span className={styles.statusBannerDesc}>
              Esta solicitação expirou sem ser respondida e não pode ser
              modificada.
            </span>
          </div>
        </div>
      ) : isResolved ? (
        <>
          <div
            className={clsx(
              styles.statusBanner,
              request.status === "approved"
                ? styles.statusBannerApproved
                : styles.statusBannerRejected,
            )}
          >
            <div className={styles.statusBannerIcon}>
              {request.status === "approved" ? (
                <LuCheck size={18} />
              ) : (
                <LuX size={18} />
              )}
            </div>
            <div className={styles.statusBannerText}>
              <span className={styles.statusBannerTitle}>
                Solicitação {STATUS_RESOLVED_LABEL[request.status]}
              </span>
              {request.reviewedAt && (
                <span className={styles.statusBannerDesc}>
                  {formatMessageTime(
                    request.reviewedAt instanceof Date
                      ? request.reviewedAt.toISOString()
                      : request.reviewedAt,
                  )}
                </span>
              )}
            </div>
          </div>

          {request.reviewedBy && (
            <div className={styles.reviewedByRow}>
              <span className={styles.reviewedByLabel}>Revisado por</span>
              <div className={styles.reviewedByUser}>
                <div className={styles.reviewerAvatar}>
                  {request.reviewedBy.avatar ? (
                    <img
                      src={request.reviewedBy.avatar}
                      alt={request.reviewedBy.name}
                      className={styles.reviewerAvatarImg}
                    />
                  ) : (
                    <span>{reviewerInitials}</span>
                  )}
                </div>
                <span className={styles.reviewerName}>
                  {request.reviewedBy.name}
                </span>
              </div>
            </div>
          )}
        </>
      ) : isActionable && rejectForm.isOpen ? (
        <div className={styles.rejectForm}>
          <FormTextAreaField
            id="rejectReason"
            label="Motivo da rejeição"
            showTitle
            placeholder="Descreva o motivo da rejeição..."
            value={rejectForm.reason}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              rejectForm.setReason(e.target.value)
            }
            rows={4}
            errorMessage={rejectForm.error}
            theme="admin"
            maxHeight={500}
          />
          <div className={styles.rejectFormActions}>
            <Button
              scheme="danger"
              variant="filled"
              size="md"
              width="100%"
              onClick={rejectForm.submit}
              disabled={isRejecting}
              loading={isRejecting}
            >
              Confirmar rejeição
            </Button>
            <Button
              scheme="neutral"
              variant="outline"
              size="md"
              width="100%"
              onClick={rejectForm.cancel}
              disabled={isRejecting}
            >
              Cancelar
            </Button>
          </div>
        </div>
      ) : isActionable ? (
        <div className={styles.actionButtons}>
          <Button
            scheme="success"
            variant="glass"
            size="md"
            width="100%"
            onClick={onApprove}
            disabled={isApproving}
            loading={isApproving}
          >
            Aprovar
          </Button>
          <Button
            scheme="danger"
            variant="outline"
            size="md"
            width="100%"
            onClick={rejectForm.open}
            disabled={isApproving}
          >
            Rejeitar
          </Button>
        </div>
      ) : null}

      {request.expiresAt && isActionable && (
        <div className={styles.expiresContainer}>
          <div className={styles.expiresIconWrapper}>
            <LuAlarmClock size={16} />
          </div>
          <div className={styles.expiresContent}>
            <span className={styles.expiresLabel}>Expira em</span>
            <span className={styles.expiresValue}>
              {formatDateCompactLabel(
                request.expiresAt instanceof Date
                  ? request.expiresAt.toISOString()
                  : request.expiresAt,
              )}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestDetailsActions;
