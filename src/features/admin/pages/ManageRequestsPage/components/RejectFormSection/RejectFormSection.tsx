import React from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import styles from "./RejectFormSection.module.scss";

interface RejectFormSectionProps {
  reason: string;
  onReasonChange: (value: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
  error?: string;
}

const RejectFormSection: React.FC<RejectFormSectionProps> = ({
  reason,
  onReasonChange,
  onConfirm,
  onCancel,
  isLoading = false,
  error,
}) => {
  return (
    <div className={styles.rejectForm}>
      <FormTextAreaField
        id="rejectReason"
        label="Motivo da rejeição"
        showTitle
        placeholder="Descreva o motivo da rejeição..."
        value={reason}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
          onReasonChange(e.target.value)
        }
        rows={4}
        errorMessage={error}
        theme="admin"
      />

      <div className={styles.actions}>
        <Button
          scheme="neutral"
          variant="outline"
          size="md"
          radius="pill"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancelar
        </Button>
        <Button
          scheme="danger"
          variant="outline"
          size="md"
          radius="pill"
          onClick={onConfirm}
          disabled={isLoading}
          loading={isLoading}
          loadingText="Rejeitando..."
        >
          Confirmar rejeição
        </Button>
      </div>
    </div>
  );
};

export default RejectFormSection;