import React from "react";
import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import styles from "./SectionViewAllLink.module.scss";
import { SectionViewAllLinkProps } from "./types";

// "Ver todas →" do header das seções — mesmo visual em Atividades, Distribuição e
// Tarefas. Com `to` é um link de navegação; com `onClick`, um botão.
const SectionViewAllLink: React.FC<SectionViewAllLinkProps> = ({
  label = "Ver todas",
  to,
  onClick,
  ariaLabel,
}) => {
  const content = (
    <>
      <span>{label}</span>
      <LuArrowRight className={styles.arrow} size={15} aria-hidden="true" />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={styles.link} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={styles.link} onClick={onClick} aria-label={ariaLabel}>
      {content}
    </button>
  );
};

export default SectionViewAllLink;
