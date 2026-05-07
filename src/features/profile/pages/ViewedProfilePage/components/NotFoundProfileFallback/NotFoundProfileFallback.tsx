import React from "react";
import clsx from "clsx";
import styles from "./NotFoundProfileFallback.module.scss";
import { NotFoundProfileFallbackProps } from "./types";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import MainPaths from "@/shared/constants/paths/mainPaths";
import { LuUserRoundX } from "react-icons/lu";

const NotFoundProfileFallback: React.FC<NotFoundProfileFallbackProps> = ({
  username,
  className,
}) => {
  return (
    <div
      className={clsx(styles.wrapper, className)}
      role="region"
      aria-label="Perfil não encontrado"
    >
      <div className={styles.card}>
        <div className={styles.iconBox} aria-hidden>
          <LuUserRoundX size={36} color="#666" />
        </div>

        <div className={styles.body}>
          <div className={styles.infoNotFound}>
            <div className={styles.titleContainer}>
              <h2 className={styles.title}>Usuário não encontrado</h2>

              <p className={styles.description}>
                {username ? (
                  <>
                    Não encontramos o usuário{" "}
                    <span className={styles.highlight}>"{username}"</span>.
                  </>
                ) : (
                  "Não foi especificado um usuário para visualização."
                )}
              </p>
            </div>

            <div className={styles.actions}>
              <ButtonLink
                to={MainPaths.COLLABORATORS}
                variant="outline"
                scheme={"neutral"}
              >
                Voltar à busca
              </ButtonLink>
            </div>
          </div>

          <small className={styles.hint}>
            Dica: verifique se o nome de usuário foi digitado corretamente (sem
            espaços). Se você tiver certeza do nome, entre em contato com um
            administrador.
          </small>
        </div>
      </div>
    </div>
  );
};

export default NotFoundProfileFallback;
