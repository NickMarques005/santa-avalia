import { useEffect, useId, useRef } from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { buildAuthAppUrl } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";
import { AuthPaths } from "@/shared/constants/paths/authPaths";
import images from "@/shared/utils/ui/images/images";
import styles from "./SessionExpiredModal.module.scss";
import BaseModal from "../BaseModal/BaseModal";
import { SessionExpiredModalProps } from "./types";

const { session_expired_illustration } = images.modal_images.illustrations;

export default function SessionExpiredModal({ onStay }: SessionExpiredModalProps) {
  const titleId = useId();
  const messageId = useId();
  const signInRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    signInRef.current?.focus();
  }, []);

  return (
    <BaseModal size="md">
      <div
        className={styles.container}
        role="alertdialog"
        aria-labelledby={titleId}
        aria-describedby={messageId}
      >
        <img className={styles.illustration} src={session_expired_illustration} alt="" />

        <span className={styles.eyebrow}>Sessão encerrada</span>
        <h2 id={titleId} className={styles.title}>
          Sua sessão expirou
        </h2>
        <p id={messageId} className={styles.message}>
          Por segurança, encerramos sua sessão após um período de inatividade. Tudo o que você já salvou
          continua guardado.
        </p>

        <div className={styles.actions}>
          <ButtonLink
            ref={signInRef}
            href={buildAuthAppUrl(`${AuthPaths.SIGNIN}?redirect=${encodeURIComponent(window.location.href)}`)}
            size="lg"
            radius="rounded"
            width="100%"
          >
            Entrar novamente
          </ButtonLink>
          <Button size="lg" radius="rounded" width="100%" variant="outline" onClick={onStay}>
            Ficar nesta página
          </Button>
        </div>
      </div>
    </BaseModal>
  );
}
