import React from "react";
import { IconType } from "react-icons";
import {
  LuArrowDown,
  LuArrowLeft,
  LuArrowRight,
  LuArrowUp,
  LuPlus,
} from "react-icons/lu";
import styles from "./ShortcutKeys.module.scss";

const ARROW_KEY_ICONS: Record<string, IconType> = {
  "↑": LuArrowUp,
  "↓": LuArrowDown,
  "←": LuArrowLeft,
  "→": LuArrowRight,
};

interface ShortcutKeysProps {
  keys: string[];
  className?: string;
}

// Teclas de um atalho (kbd + "+"), compartilhado entre o painel e a barra de tutorial
const ShortcutKeys: React.FC<ShortcutKeysProps> = ({ keys, className }) => (
  <div className={`${styles.keysContainer} ${className ?? ""}`}>
    {keys.map((key, index) => {
      const ArrowIcon = ARROW_KEY_ICONS[key];
      return (
        <React.Fragment key={index}>
          <kbd className={styles.key}>
            {ArrowIcon ? <ArrowIcon size={12} color="#3c4043" /> : key}
          </kbd>
          {index < keys.length - 1 && (
            <LuPlus size={12} className={styles.plus} color="currentColor" />
          )}
        </React.Fragment>
      );
    })}
  </div>
);

export default ShortcutKeys;
