import styles from "./AccountValidationRequestForm.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import MainPaths from "@/shared/constants/paths/mainPaths";
import SignOutMessage from "@/features/access/components/SignOutMessage";
import { useAccountValidationRequestForm } from "../../hooks/useAccountValidationRequestForm";

interface AccountValidationRequestFormProps {
  onSubmit: (message?: string) => Promise<void>;
  isLoading: boolean;
  // showBackButton útil para o caso de ser exibido fora da página de awaiting approval
  showBackButton?: boolean;
  // showSignOut pode ser desabilitado quando o form é exibido em outros contextos
  showSignOut?: boolean;
}

const AccountValidationRequestForm = ({
  onSubmit,
  isLoading,
  showBackButton = true,
  showSignOut = true,
}: AccountValidationRequestFormProps) => {
  const { message, handleMessageChange, handleFormSubmit } =
    useAccountValidationRequestForm({ onSubmit });

  return (
    <form className={styles.contentContainer} onSubmit={handleFormSubmit}>
      <div className={styles.fieldWrapper}>
        <FormTextAreaField
          id="validation-message"
          label="Mensagem para o administrador (opcional)"
          showTitle
          value={message}
          onChange={handleMessageChange}
          placeholder="Descreva brevemente o motivo da solicitação..."
          disabled={isLoading}
          rows={3}
        />
      </div>

      <div className={styles.buttonGroup}>
        <Button
          type="submit"
          scheme="primary"
          variant="filled"
          loading={isLoading}
          disabled={isLoading}
        >
          Solicitar Aprovação
        </Button>

        {showBackButton && (
          <ButtonLink to={MainPaths.ROOT} scheme="neutral" variant="glass">
            Voltar ao Início
          </ButtonLink>
        )}
      </div>

      {showSignOut && <SignOutMessage />}
    </form>
  );
};

export default AccountValidationRequestForm;
