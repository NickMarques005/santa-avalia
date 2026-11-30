import React from "react";
import clsx from "clsx";
import type { IconType } from "react-icons";
import { LuFileSpreadsheet } from "react-icons/lu";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import styles from "./FileFormatGuide.module.scss";

export interface FileFormatGuideItem {
  /** Colunas descritas pela linha; várias separadas por vírgula viram chips separados. */
  column: string;
  text: React.ReactNode;
}

export interface FileFormatGuideProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Botões do cabeçalho (ajuda, baixar modelo…). */
  actions?: React.ReactNode;
  items: FileFormatGuideItem[];
  icon?: IconType;
  className?: string;
}

/** Bloco "Como montar o arquivo": cabeçalho com ações e a lista de colunas esperadas. */
const FileFormatGuide: React.FC<FileFormatGuideProps> = ({
  title = "Como montar o arquivo",
  description,
  actions,
  items,
  icon = LuFileSpreadsheet,
  className,
}) => (
  <section className={clsx(styles.guide, className)}>
    <header className={styles.header}>
      <IconTile icon={icon} size={40} color="#c42a3c" />
      <div className={styles.heading}>
        <h4 className={styles.title}>{title}</h4>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </header>

    {items.length > 0 && (
      <dl className={styles.items}>
        {items.map((item) => (
          <div key={item.column} className={styles.item}>
            <dt className={styles.columns}>
              {item.column.split(/\s*,\s*/).map((column) => (
                <code key={column} className={styles.chip}>
                  {column}
                </code>
              ))}
            </dt>
            <dd className={styles.text}>{item.text}</dd>
          </div>
        ))}
      </dl>
    )}
  </section>
);

export default FileFormatGuide;
