import React from "react";
import { LuLink } from "react-icons/lu";
import styles from "./ExternalEvaluatorBadge.module.scss";

const VARIANTS = {
  external: { label: "Externo", title: "Avaliador externo — avaliou por link, sem conta" },
  invited: { label: "Convidado", title: "Avaliou pelo link de convite, com a própria conta (não estava designado)" },
} as const;

/**
 * Quem avaliou por convite (magic link): `external` = sem conta, perfil nem avatar; `invited` = com a própria conta,
 * fora dos avaliadores designados (bônus — não conta como esperado).
 */
const ExternalEvaluatorBadge: React.FC<{ variant?: keyof typeof VARIANTS }> = ({ variant = "external" }) => (
  <span className={styles.badge} title={VARIANTS[variant].title}>
    <LuLink size={11} aria-hidden="true" />
    {VARIANTS[variant].label}
  </span>
);

export default ExternalEvaluatorBadge;
