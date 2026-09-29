import React from "react";
import clsx from "clsx";
import styles from "./FloatingPanelToolbar.module.scss";
import { FloatingPanelToolbarProps } from "./types";

// Irmã de FloatingPanelHeader/Content/Footer (não fica dentro de
// FloatingPanelContent) — é o lugar certo pra uma ResourceToolbar (busca,
// filtros) num floating panel com lista: como só FloatingPanelContent tem
// overflow-y: auto, qualquer coisa fora dela (Header, esta toolbar, Footer)
// fica fixa enquanto só a lista rola por baixo.
const FloatingPanelToolbar: React.FC<FloatingPanelToolbarProps> = ({
  children,
  className,
}) => {
  return <div className={clsx(styles.toolbar, className)}>{children}</div>;
};

export default FloatingPanelToolbar;
