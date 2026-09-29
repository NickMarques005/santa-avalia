import React from "react";
import clsx from "clsx";
import type { InfoSideRowProps } from "./types";
import styles from "./InfoSideRow.module.scss";

// Wrapper de layout: acopla um bloco "info" (ex.: ícone + mensagem) a um
// bloco "side" (ex.: horário, tag) numa linha flex. Quando o espaço
// disponível não comporta os dois, o flex-wrap manda o "side" para uma
// nova linha, abaixo do "info" — sem precisar de media query por consumidor.
const InfoSideRow: React.FC<InfoSideRowProps> = ({
  info,
  side,
  className,
  infoClassName,
  sideClassName,
}) => (
  <div className={clsx(styles.wrap, className)}>
    <div className={clsx(styles.info, infoClassName)}>{info}</div>
    <div className={clsx(styles.side, sideClassName)}>{side}</div>
  </div>
);

export default InfoSideRow;
