import React from "react";
import SettingsControl from "@/features/form-builder/pages/BuildFormSettingsPage/components/SettingControl";
import styles from "./GlobalSettingRow.module.scss";
import { GlobalSettingRowProps } from "./types";

// Linha genérica (título/descrição + controle) pra preferências globais —
// mesmo visual de SettingsOptionRow, mas com value/onChange por prop em vez
// de acoplar a useBuilderSettings (que só existe pro form aberto no builder).
const GlobalSettingRow: React.FC<GlobalSettingRowProps> = ({
  option,
  value,
  onChange,
  themeColor = "blue",
  disabled = false,
}) => (
  <div className={styles.row}>
    <div className={styles.info}>
      <h4 className={styles.title}>{option.title}</h4>
      <p className={styles.description}>{option.description}</p>
    </div>
    <div className={styles.control}>
      <SettingsControl
        option={option}
        value={value}
        onChange={onChange}
        themeColor={themeColor}
        disabled={disabled}
      />
    </div>
  </div>
);

export default GlobalSettingRow;
