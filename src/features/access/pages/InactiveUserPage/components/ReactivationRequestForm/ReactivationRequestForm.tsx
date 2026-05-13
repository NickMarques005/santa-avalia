import styles from "./ReactivationRequestForm.module.scss";
import { useReactivationRequestForm } from "../../hooks/useReactivationRequestForm";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import MainPaths from "@/shared/constants/paths/mainPaths";
import SignOutMessage from "@/features/access/components/SignOutMessage";

interface ReactivationRequestFormProps {
  onSubmit: (email: string) => Promise<void>;
  isLoading: boolean;
  userEmail?: string;
}

const ReactivationRequestForm = ({
  onSubmit,
  isLoading,
  userEmail,
}: ReactivationRequestFormProps) => {
  const {
    form,
    errors,
    handleInputChange,
    validateSingleField,
    handleFormSubmit,
    isFormValid,
  } = useReactivationRequestForm({ onSubmit, userEmail });

  return (
    <form className={styles.contentContainer} onSubmit={handleFormSubmit}>
      <div className={styles.inputWrapper}>
        <span className={styles.inputLabel}>Email ou nome do usuário</span>
        <FormInputField
          id="reactivation-email"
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
          Solicitar Reativação
        </Button>
        <ButtonLink to={MainPaths.ROOT} scheme="neutral" variant="glass">
          Voltar ao Início
        </ButtonLink>
      </div>

      <SignOutMessage />
    </form>
  );
};

export default ReactivationRequestForm;