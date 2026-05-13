import styles from "./ApprovalRequestForm.module.scss";
import { useApprovalRequestForm } from "../../hooks/useApprovalRequestForm";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import MainPaths from "@/shared/constants/paths/mainPaths";
import SignOutMessage from "../../../../components/SignOutMessage";
import Button from "@/shared/components/controls/toggle/button/Button";
import FormInputField from "@/shared/components/controls/input/FormInputField";

interface ApprovalRequestFormProps {
  onSubmit: (email: string) => Promise<void>;
  isLoading: boolean;
  userEmail?: string;
}

const ApprovalRequestForm = ({
  onSubmit,
  isLoading,
  userEmail,
}: ApprovalRequestFormProps) => {
  const {
    form,
    errors,
    handleInputChange,
    validateSingleField,
    handleFormSubmit,
    isFormValid,
  } = useApprovalRequestForm({ onSubmit, userEmail });

  return (
    <form className={styles.contentContainer} onSubmit={handleFormSubmit}>
      <div className={styles.inputWrapper}>
        <span className={styles.inputLabel}>Email ou nome do usuário</span>
        <FormInputField
          id="approval-email"
          value={form.requestEmail}
          onChange={handleInputChange("requestEmail")}
          placeholder="Email ou nome do usuário"
          variant="custom-generic-input-rounded"
          disabled={isLoading}
          errorMessage={errors.requestEmail}
          onBlur={() => validateSingleField("requestEmail")}
        />
      </div>

      <div className={styles.buttonGroup}>
        <Button
          type="submit"
          scheme="primary"
          variant="filled"
          loading={isLoading}
          disabled={isLoading || !isFormValid}
        >
          Solicitar Aprovação
        </Button>
        <ButtonLink to={MainPaths.ROOT} scheme="neutral" variant="glass">
          Voltar ao Início
        </ButtonLink>
      </div>

      <SignOutMessage />
    </form>
  );
};

export default ApprovalRequestForm;