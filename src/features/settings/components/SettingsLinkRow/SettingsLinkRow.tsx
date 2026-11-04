import { FC } from "react";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { SettingsLinkRowProps } from "./types";
import styles from "./SettingsLinkRow.module.scss";

/** Linha "ícone + título + descrição + botão de link", usada em Ajuda e em Segurança da conta. */
const SettingsLinkRow: FC<SettingsLinkRowProps> = ({
  icon: Icon,
  title,
  description,
  to,
  actionLabel = "Abrir",
}) => (
  <div className={styles.item}>
    <span className={styles.icon}>
      <Icon size={20} />
    </span>
    <div className={styles.text}>
      <span className={styles.title}>{title}</span>
      <span className={styles.description}>{description}</span>
    </div>
    <ButtonLink to={to} variant="outline" size="sm">
      {actionLabel}
    </ButtonLink>
  </div>
);

export default SettingsLinkRow;
