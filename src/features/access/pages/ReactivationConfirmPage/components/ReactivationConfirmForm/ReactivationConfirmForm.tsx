import styles from "./ReactivationConfirmForm.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import MainPaths from "@/shared/constants/paths/mainPaths";
import { useState } from "react";
import {
  LuMessageSquare,
  LuShieldCheck,
  LuArrowLeft,
  LuSend,
} from "react-icons/lu";
import images from "@/shared/utils/ui/images/images";

interface ReactivationConfirmFormProps {
  onSubmit: (message: string) => Promise<void>;
  isLoading: boolean;
}

const MAX_MESSAGE_LENGTH = 600;

const ILLUSTRATION_URL = images.authentication_images.reactivation_account_confirm_illustration;

const ReactivationConfirmForm = ({
  onSubmit,
  isLoading,
}: ReactivationConfirmFormProps) => {
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(message.trim());
  };

  return (
    <form className={styles.container} onSubmit={handleSubmit}>
      {/* Ilustração */}
      <img
        src={ILLUSTRATION_URL}
        alt="Reativação de conta"
        className={styles.illustration}
      />

      {/* Título e descrição */}
      <div className={styles.heading}>
        <h1 className={styles.title}>Solicitar reativação da conta</h1>
        <p className={styles.description}>
          Informe o motivo da reativação da sua conta. Sua solicitação será
          analisada por um administrador.
        </p>
      </div>

      {/* Campo de mensagem */}
      <div className={styles.fieldWrapper}>
        <div className={styles.fieldLabel}>
          <LuMessageSquare size={16} className={styles.fieldLabelIcon} />
          <span>Motivo da reativação</span>
          <span className={styles.optionalBadge}>Opcional</span>
        </div>
        <div className={styles.textareaWrapper}>
          <textarea
            id="reactivation-message"
            className={styles.textarea}
            placeholder="Descreva brevemente o motivo da reativação..."
            value={message}
            onChange={(e) => {
              if (e.target.value.length <= MAX_MESSAGE_LENGTH)
                setMessage(e.target.value);
            }}
            rows={5}
            disabled={isLoading}
          />
          <span className={styles.charCount}>
            {message.length}/{MAX_MESSAGE_LENGTH}
          </span>
        </div>
      </div>

      {/* Info de segurança */}
      <div className={styles.infoBox}>
        <LuShieldCheck size={22} className={styles.infoIcon} />
        <div className={styles.infoText}>
          <span className={styles.infoTitle}>
            Todas as solicitações são tratadas com segurança e
            confidencialidade.
          </span>
          <span className={styles.infoSub}>
            Você receberá uma resposta por e-mail em até 3 dias úteis.
          </span>
        </div>
      </div>

      {/* Botões */}
      <div className={styles.buttonGroup}>
        <Button
          type="submit"
          scheme="primary"
          variant="filled"
          loading={isLoading}
          disabled={isLoading}
          width="100%"
          radius="pill"
        >
          <LuSend size={16} className={styles.buttonIcon} />
          Enviar solicitação
        </Button>
        <ButtonLink
          to={MainPaths.ROOT}
          scheme="neutral"
          variant="outline"
          width="100%"
          radius="pill"
        >
          <LuArrowLeft size={16} className={styles.buttonIcon} />
          Voltar ao início
        </ButtonLink>
      </div>
    </form>
  );
};

export default ReactivationConfirmForm;
