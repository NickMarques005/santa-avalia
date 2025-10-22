import { FiX } from "react-icons/fi";
import BaseModal from "@/shared/components/modal/BaseModal/component";
import styles from "./LinkEmailPasswordModal.module.scss";
import FormInputField from "../../input/FormInputField";
import AuthButton from "../../toggle/button/AuthButton";
import { LinkEmailPasswordModalProps } from "./types";
import InfoMessage from "../../message/InfoMessage";

const LinkEmailPasswordModal = ({
  onCancel,
  onLink,
  isLinking,
  values,
  errors,
  userRole,
  handleChange,
  showPasswords,
  togglePasswordVisibility
}: LinkEmailPasswordModalProps) => {
  return (
    <BaseModal isBlocking={false} size="md" onClose={onCancel}>
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <h3 className={styles.title}>Vincular E-mail/Senha</h3>
          <button onClick={onCancel} className={styles.closeButton}>
            <FiX size={24} />
          </button>
        </div>

        <div className={styles.content}>
          <InfoMessage
            variant="default"
            compact={false}
            title="Sobre o vínculo com E-mail/Senha"
            description="Essa opção permite que você faça login com e-mail e senha além dos provedores conectados. É útil caso você perca o acesso à conta externa (como Google ou Microsoft)."
          />
          <div className={styles.inputGroup}>
            <FormInputField
              id="link-email"
              title="Email"
              showTitle={false}
              value={values.email}
              onChange={(e) => handleChange("email")(e.target.value)}
              placeholder="E-mail do Usuário"
              errorMessage={errors.email}
              disabled={true}
            />

            <FormInputField
              id="link-password"
              type={showPasswords.password ? "text" : "password"}
              title="Senha de vinculação"
              showTitle
              value={values.password}
              onChange={(e) => handleChange("password")(e.target.value)}
              placeholder="Digite nova senha para vincular"
              errorMessage={errors.password}
              iconRightName={showPasswords.password ? 'FaEye' : 'FaEyeSlash'}
              onIconRightPress={() => togglePasswordVisibility("password")}
            />
          </div>

          <div className={styles.actions}>
            <AuthButton
              textLabel="Vincular"
              onClick={onLink}
              loading={isLinking}
              disabled={isLinking || !values.email || !values.password}
              userRole={userRole}
            />
          </div>
        </div>
      </div>
    </BaseModal>
  );
};

export default LinkEmailPasswordModal;
