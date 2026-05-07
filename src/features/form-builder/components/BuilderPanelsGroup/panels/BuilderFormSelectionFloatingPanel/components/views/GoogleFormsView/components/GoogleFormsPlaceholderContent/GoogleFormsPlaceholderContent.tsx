import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./GoogleFormsPlaceholderContent.module.scss";
import images from "@/shared/utils/ui/images/images";
import { GoogleFormsPlaceholderContentProps } from "./types";
import { SiGoogleforms } from "react-icons/si";
import { LuInfo } from "react-icons/lu";

const GoogleFormsPlaceholderContent: React.FC<
  GoogleFormsPlaceholderContentProps
> = ({ onConnect, isAuthenticating }) => {
  const googleFormsIconSrc =
    images.form_images.illustrations.google_forms_logo_icon;

  return (
    <div className={styles.placeholderContent}>
      <div className={styles.wrapper}>
        <div className={styles.placeholderBox}>
          <div className={styles.illustration}>
            <img
              src={googleFormsIconSrc}
              alt="Google Forms"
              className={styles.googleFormsImage}
              loading="lazy"
            />
          </div>

          <div className={styles.contentWrapper}>
            <div className={styles.textContent}>
              <h3 className={styles.title}>Conectar ao Google Forms</h3>
              <p className={styles.description}>
                Importe perguntas diretamente dos seus formulários do Google
                Forms. Você precisará autorizar o acesso temporário para
                visualizar seus formulários.
              </p>
            </div>

            <Button
              scheme="neutral"
              variant="ghost"
              leftIcon={SiGoogleforms}
              onClick={onConnect}
              disabled={isAuthenticating}
              loading={isAuthenticating}
              style={{
                background: "#7248B6",
                color: "#fff",
                padding: "12px 24px",
                fontSize: "15px",
                fontWeight: 500,
              }}
              className={styles.connectButton}
            >
              Conectar ao Google Forms
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.note}>
        <LuInfo size={16} color="#666" />
        <span>
          Seus dados permanecerão seguros. Solicitamos apenas permissão de
          leitura.
        </span>
      </div>
    </div>
  );
};

export default GoogleFormsPlaceholderContent;
