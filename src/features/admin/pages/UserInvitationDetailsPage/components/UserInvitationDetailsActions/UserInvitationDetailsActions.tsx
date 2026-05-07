import React from "react";
import styles from "./UserInvitationDetailsActions.module.scss";
import { UserInvitationData } from "@/shared/types/features/invitation/userInvitation.types";
import Button from "@/shared/components/controls/toggle/button/Button";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import { useInvitationRejectForm } from "@/features/admin/hooks/useInvitationRejectForm";

interface UserInvitationDetailsActionsProps {
  invitation: UserInvitationData;
  onApprove: (id: string) => void;
  onReject: (id: string, reason: string) => void;
  isApproving?: boolean;
  isRejecting?: boolean;
}

const STATUS_RESOLVED_LABEL: Partial<
  Record<UserInvitationData["status"], string>
> = {
  approved: "aprovado",
  rejected: "rejeitado",
  expired: "expirado",
};

const UserInvitationDetailsActions: React.FC<
  UserInvitationDetailsActionsProps
> = ({ invitation, onApprove, onReject, isApproving, isRejecting }) => {
  const isPending = invitation.status === "pending";

  const rejectForm = useInvitationRejectForm({
    onConfirm: (reason) => onReject(invitation.id, reason),
  });

  return (
    <div className={styles.actionsCard}>
      {!isPending ? (
        <p className={styles.resolvedMessage}>
          Este convite já foi{" "}
          <strong>
            {STATUS_RESOLVED_LABEL[invitation.status] ?? invitation.status}
          </strong>{" "}
          e não pode ser modificado.
        </p>
      ) : rejectForm.isOpen ? (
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
              {"Confirmar rejeição"}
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
      ) : (
        <div className={styles.actionButtons}>
          <Button
            scheme="admin"
            variant="glass"
            size="md"
            width="100%"
            onClick={() => onApprove(invitation.id)}
            disabled={isApproving}
          >
            {isApproving ? "Aprovando..." : "Aprovar"}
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
      )}

      {invitation.expiresAt && isPending && (
        <div className={styles.expiresInfo}>
          <span className={styles.expiresLabel}>Expira em</span>
          <span className={styles.expiresValue}>
            {formatDateCompactLabel(
              invitation.expiresAt instanceof Date
                ? invitation.expiresAt.toISOString()
                : invitation.expiresAt,
            )}
          </span>
        </div>
      )}
    </div>
  );
};

export default UserInvitationDetailsActions;
