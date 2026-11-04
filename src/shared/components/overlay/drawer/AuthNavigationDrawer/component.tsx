import React from "react";
import clsx from "clsx";
import AuthNavigationLinks from "@/shared/components/navigation/AuthNavigationLinks";
import styles from "./AuthNavigationDrawer.module.scss";
import DefaultDrawer from "../DefaultDrawer";
import { AuthNavigationDrawerProps } from "./types";
import { FaUser } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { LEGAL_DOCUMENTS } from "@/legal/legalDocuments.constants";
const AuthNavigationDrawer: React.FC<AuthNavigationDrawerProps> = ({
  open,
  onClose,
  variant = "dark",
  side = "right",
  width,
  ariaLabel = "Navegação de autenticação"
}) => {
  const linkMode = variant === "light" ? "light" : "dark";
  return <DefaultDrawer open={open} onClose={onClose} side={side} width={width} ariaLabel={ariaLabel} variant={variant} rounded={true}>
      <div className={clsx(styles.container, styles[variant])} role="presentation">
        <div className={styles.wrapper}>
          <div className={styles.headerContainer} aria-hidden>
            <div className={styles.iconContainer}>
              <div className={styles.iconBox}>
                <FaUser size={24} color={variant === "light" ? "#111827" : "#ddd"} />
              </div>
              <div className={styles.headerText}>
                <div className={styles.title}>Acesse ou crie sua conta</div>
              </div>
            </div>
          </div>


          <div className={styles.content}>
            <AuthNavigationLinks mode={linkMode} mobile />
          </div>

          <div className={styles.footer}>
            <small className={styles.footerText}>
              Ao continuar você aceita os <Link to={LEGAL_DOCUMENTS.terms.path}>Termos de Uso</Link> e a{" "}
              <Link to={LEGAL_DOCUMENTS.privacy.path}>Política de Privacidade</Link>.
            </small>
          </div>
        </div>
      </div>
    </DefaultDrawer>;
};
export default AuthNavigationDrawer;