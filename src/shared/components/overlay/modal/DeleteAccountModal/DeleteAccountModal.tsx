import Button from "@/shared/components/controls/toggle/button/Button";
import { FiAlertTriangle, FiX } from "react-icons/fi";
import { DeleteAccountModalProps } from "./types";
import BaseModal from "../BaseModal/BaseModal";
import styles from "./DeleteAccountModal.module.scss";
import FormInputField from "../../../controls/input/FormInputField";

const DeleteAccountModal = ({
  onCancel,
  onDelete,
  isDeleting,
  values,
  errors,
  handleChange,
}: DeleteAccountModalProps) => {
  return (
    <BaseModal size="md" borderRadius="lg" padding={0}>
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <FiAlertTriangle size={22} />
        </div>
        <button onClick={onCancel} className={styles.closeButton} aria-label="Fechar">
          <FiX size={18} />
        </button>
      </div>

      <div className={styles.titleBlock}>
        <h3 className={styles.title}>Deletar conta</h3>
        <p className={styles.subtitle}>Esta ação é permanente e não pode ser desfeita.</p>
      </div>

      <div className={styles.divider} />

      <div className={styles.content}>
        <div className={styles.warningBox}>
          <p className={styles.warningTitle}>O que acontece ao deletar</p>
          <p className={styles.warningText}>
            Sua conta será desativada imediatamente. Suas ações e tarefas anteriores
            não serão removidas da aplicação. Para recuperar o acesso, entre em
            contato com o suporte.
          </p>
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
      </div>

      <div className={styles.divider} />

      <div className={styles.actions}>
        <Button scheme="primary" variant={"glass"} onClick={onCancel}>
          Cancelar
        </Button>
        <Button
          scheme="danger"
          onClick={onDelete}
          disabled={isDeleting || !values.usernameOrEmail || !!errors.usernameOrEmail}
          loading={isDeleting}
        >
          Deletar conta
        </Button>
      </div>
    </BaseModal>
  );
};

export default DeleteAccountModal;