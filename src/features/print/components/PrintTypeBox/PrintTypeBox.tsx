import React from "react";
import styles from "./PrintTypeBox.module.scss";
import { PrintTypeBoxProps } from "./types";
import { PRINT_TYPE_MAP } from "@/shared/constants/options/print/printTypeMap.options";
const PrintTypeBox: React.FC<PrintTypeBoxProps> = ({
  type
}) => {
  const typeInfo = PRINT_TYPE_MAP[type];
  return <div className={styles.printTypeBox} style={{
    borderColor: typeInfo.color,
    backgroundColor: typeInfo.bgColor
  }}>
            <div className={styles.iconContainer} style={{
      backgroundColor: typeInfo.color
    }}>
                {typeInfo.icon && <typeInfo.icon size={16} color="#ffffff" />}
            </div>
            <div className={styles.textContent}>
                <span className={styles.label}>{typeInfo.label}</span>
                <span className={styles.description}>{typeInfo.description}</span>
            </div>
        </div>;
};
export default PrintTypeBox;