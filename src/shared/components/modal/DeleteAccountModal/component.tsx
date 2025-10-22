import { FiAlertTriangle, FiX } from "react-icons/fi";
import { DeleteAccountModalProps } from "./types";
import BaseModal from "../BaseModal/component";
import styles from "./DeleteAccountModal.module.scss";
import FormInputField from "../../input/FormInputField";
import BaseButton from "../../toggle/button/BaseButton";

const DeleteAccountModal = ({
  onCancel,
  onDelete,
  isDeleting,
  values,
  errors,
  handleChange,
}: DeleteAccountModalProps) => {
  return (
    <BaseModal isBlocking={false} size="md" onClose={onCancel}>
      <div className={styles.header}>
        <h3 className={styles.title}>Deletar Conta</h3>
        <button onClick={onCancel} className={styles.closeButton}>
          <FiX size={24} />
        </button>
      </div>

      <div className={styles.content}>
        <div className={styles.messageContainer}>
          <div className={styles.iconWrapper}>
            <FiAlertTriangle size={28} />
          </div>
          <div className={styles.importantText}>
            <strong>Isso é extremamente importante</strong>
            <p>A exclusão da sua conta é permanente e precisa ser confirmada.</p>
          </div>
        </div>

        <div className={styles.explanation}>
          Sua conta será excluída imediatamente. No entanto, se precisar recuperar,
          entre em contato com nosso suporte. Suas ações e tarefas anteriores não
          serão apagadas da aplicação.
        </div>

        <FormInputField
          id="usernameOrEmail"
          placeholder="Digite seu nome de usuário ou email"
          value={values.usernameOrEmail}
          onChange={handleChange("usernameOrEmail")}
          errorMessage={errors.usernameOrEmail}
          showTitle
          title="Confirme sua identidade"
        />

        <div className={styles.actions}>
          <BaseButton
            onClick={onDelete}
            textLabel="Deletar Conta"
            loading={isDeleting}
            disabled={isDeleting || !values.usernameOrEmail || !!errors.usernameOrEmail}
            variant="danger"
          />
        </div>
      </div>
    </BaseModal>
  );
};

export default DeleteAccountModal;
