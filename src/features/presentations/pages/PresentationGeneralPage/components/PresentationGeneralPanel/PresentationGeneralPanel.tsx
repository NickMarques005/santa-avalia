import React from "react";
import clsx from "clsx";
import type { PresentationGeneralPanelProps } from "./types";
import styles from "./PresentationGeneralPanel.module.scss";

// Card do bloco de preparo da visão geral.
const PresentationGeneralPanel: React.FC<PresentationGeneralPanelProps> = ({ className, children }) => (
  <section className={clsx(styles.panel, className)}>{children}</section>
);

export default PresentationGeneralPanel;
