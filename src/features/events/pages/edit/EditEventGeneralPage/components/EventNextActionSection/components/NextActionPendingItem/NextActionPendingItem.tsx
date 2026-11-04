import React from "react";
import clsx from "clsx";
import { LuChevronRight, LuCircleAlert } from "react-icons/lu";
import styles from "./NextActionPendingItem.module.scss";
import { NextActionPendingItemProps } from "./types";

// Uma pendência/sugestão: ícone de alerta + texto. Com `onResolve` vira um botão
// que leva pra tela onde ela se resolve.
const NextActionPendingItem: React.FC<NextActionPendingItemProps> = ({
  pending,
}) => {
  const content = (
    <>
      <span className={styles.icon} aria-hidden="true">
        <LuCircleAlert size={18} />
      </span>
      <span className={styles.label}>{pending.label}</span>
    </>
  );

  const className = clsx(styles.item, styles[`severity-${pending.severity}`]);

  if (!pending.onResolve) {
    return <li className={className}>{content}</li>;
  }

  return (
    <li>
      <button
        type="button"
        className={clsx(className, styles.itemAction)}
        onClick={pending.onResolve}
      >
        {content}
        <LuChevronRight className={styles.chevron} size={15} aria-hidden="true" />
      </button>
    </li>
  );
};

export default NextActionPendingItem;
