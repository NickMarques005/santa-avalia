import React from "react";
import { LuTriangleAlert } from "react-icons/lu";
import styles from "./CoverageWarning.module.scss";
import { CoverageWarningProps } from "./types";
import Button from "@/shared/components/controls/toggle/button/Button";

// Faixa de atenção: projetos sem avaliador + atalho pra lista de projetos.
const CoverageWarning: React.FC<CoverageWarningProps> = ({
  unassignedProjects,
  totalProjects,
  onViewProjects,
}) => (
  <div className={styles.warning} role="status">
    <LuTriangleAlert className={styles.icon} size={20} aria-hidden="true" />
    <p className={styles.text}>
      <strong>
        {unassignedProjects} de {totalProjects}
      </strong>{" "}
      {unassignedProjects === 1 ? "projeto sem avaliador" : "projetos sem avaliador"}
    </p>
    <Button
      variant="outline"
      scheme="warning"
      size="sm"
      radius="rounded"
      onClick={onViewProjects}
    >
      Ver projetos
    </Button>
  </div>
);

export default CoverageWarning;
