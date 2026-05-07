import React from "react";
import clsx from "clsx";
import styles from "./AuthNavigationLinks.module.scss";
import { useAuthPageLinks } from "@/shared/hooks/links/useAuthPageLinks";
import { AuthNavigationLinksProps } from "./types";

const AuthNavigationLinks: React.FC<AuthNavigationLinksProps> = ({
  mode = "dark",
  mobile = false,
}) => {
  const links = useAuthPageLinks();
  const signIn = links[0];
  const signUp = links[1];

  const handle = (fn?: (() => void) | undefined) => {
    try {
      fn?.();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <nav
      className={clsx(styles.container, styles[mode], {
        [styles.mobile]: mobile,
      })}
      aria-label="Links de autenticação"
    >
      <div
        className={styles.pill}
        role="group"
        aria-label="Ações de autenticação"
      >
        <button
          type="button"
          className={clsx(styles.btn, styles.signin)}
          onClick={() => handle(signIn?.navigateTo)}
          aria-label={signIn?.label ?? "Entrar"}
        >
          {signIn?.label ?? "Entrar"}
        </button>
        <button
          type="button"
          className={clsx(styles.btn, styles.create)}
          onClick={() => handle(signUp?.navigateTo)}
          aria-label={signUp?.label ?? "Criar Conta"}
        >
          {signUp?.label ?? "Criar Conta"}
        </button>
      </div>
    </nav>
  );
};

export default AuthNavigationLinks;
