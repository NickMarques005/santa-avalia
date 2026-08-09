import React from "react";
import clsx from "clsx";
import styles from "./MuiTableCellContent.module.scss";

interface MuiTableCellContentProps {
  children: React.ReactNode;
  gap?: "sm" | "md";
  busy?: boolean;
  className?: string;
}

// Wrapper padrão pra qualquer renderCell do MuiBaseTable — resolve o
// line-height herdado do DataGrid (que só funciona bem com texto puro)
// sem precisar mexer no CSS global da tabela.
const MuiTableCellContent: React.FC<MuiTableCellContentProps> = ({
  children,
  gap = "md",
  busy = false,
  className,
}) => (
  <div
    className={clsx(styles.cell, gap === "sm" && styles.gapSm, busy && styles.busy, className)}
    role="group"
  >
    {children}
  </div>
);

export default MuiTableCellContent;