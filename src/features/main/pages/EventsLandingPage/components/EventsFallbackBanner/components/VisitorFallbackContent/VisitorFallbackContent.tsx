import React from "react";
import { LuArrowRight, LuSearch } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import TextLink from "@/shared/components/controls/toggle/link/TextLink";
import styles from "./VisitorFallbackContent.module.scss";
import type { VisitorFallbackContentProps } from "./types";

const VisitorFallbackContent: React.FC<VisitorFallbackContentProps> = ({
  searchValue,
  onSearchChange,
  onSearchSubmit,
  viewAllTo,
}) => (
  <div className={styles.content}>
    <h2 className={styles.title}>Conheça os eventos da instituição</h2>
    <p className={styles.subtitle}>
      Veja os eventos públicos e descubra os projetos apresentados.
    </p>

    <form
      className={styles.search}
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        onSearchSubmit();
      }}
    >
      <label className={styles.field}>
        <LuSearch className={styles.searchIcon} aria-hidden="true" />
        <input
          type="search"
          className={styles.input}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar eventos públicos"
          aria-label="Buscar eventos públicos"
          enterKeyHint="search"
        />
      </label>
      <Button type="submit" scheme="primary" size="md" radius="rounded" className={styles.submit}>
        Buscar
      </Button>
    </form>

    <TextLink
      to={viewAllTo}
      variant="red"
      size="md"
      underline="hover"
      iconRight={<LuArrowRight aria-hidden="true" />}
      className={styles.viewAll}
    >
      Ver todos os eventos
    </TextLink>
  </div>
);

export default VisitorFallbackContent;
