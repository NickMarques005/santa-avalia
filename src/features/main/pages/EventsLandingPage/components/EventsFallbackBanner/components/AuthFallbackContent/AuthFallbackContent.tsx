import React from "react";
import { LuArrowRight } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import styles from "./AuthFallbackContent.module.scss";
import type { AuthFallbackContentProps } from "./types";

const AuthFallbackContent: React.FC<AuthFallbackContentProps> = ({ onCreateEvent, exploreTo }) => (
  <div className={styles.content}>
    <h2 className={styles.title}>Prepare seu próximo evento</h2>
    <p className={styles.subtitle}>
      Cadastre projetos, monte formulários e acompanhe as avaliações.
    </p>
    <div className={styles.actions}>
      <Button
        scheme="primary"
        size="md"
        radius="rounded"
        rightIcon={LuArrowRight}
        onClick={onCreateEvent}
        className={styles.action}
      >
        Criar evento
      </Button>
      <ButtonLink
        to={exploreTo}
        variant="outline"
        scheme="neutral"
        size="md"
        radius="rounded"
        className={styles.action}
      >
        Explorar eventos
      </ButtonLink>
    </div>
  </div>
);

export default AuthFallbackContent;
