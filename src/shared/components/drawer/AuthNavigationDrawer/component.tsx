import React from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import AuthNavigationLinks from "@/shared/components/navigation/AuthNavigationLinks";
import styles from "./AuthNavigationDrawer.module.scss";
import DefaultDrawer from "../DefaultDrawer";
import { AuthNavigationDrawerProps } from "./types";

const AuthNavigationDrawer: React.FC<AuthNavigationDrawerProps> = ({
  open,
  onClose,
  variant = "dark",
  side = "right",
  width,
  ariaLabel = "Navegação de autenticação",
}) => {
  const linkMode = variant === "light" ? "light" : "dark";

  return (
    <DefaultDrawer open={open} onClose={onClose} side={side} width={width} ariaLabel={ariaLabel} variant={variant} rounded={true}>
      <div className={clsx(styles.container, styles[variant])} role="presentation">
        <div className={styles.wrapper}>
          <div className={styles.headerContainer} aria-hidden>
            <div className={styles.iconContainer}>
              <div className={styles.iconBox}>
                <BaseIcon name="FaUser" size={24} color={variant === "light" ? "#111827" : "#ddd"} />
              </div>
              <div className={styles.headerText}>
                <div className={styles.title}>Acesse ou crie sua conta</div>
              </div>
            </div>
          </div>


          <div className={styles.content}>
            <AuthNavigationLinks mode={linkMode} mobile />
          </div>

          <div className={styles.footer} aria-hidden>
            <small className={styles.footerText}>Ao continuar você aceita os termos e políticas.</small>
          </div>
        </div>
      </div>
    </DefaultDrawer>
  );
};

export default AuthNavigationDrawer;
