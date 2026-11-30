import React from "react";
import styles from "./TimerDigits.module.scss";

// Poppins não tem dígitos tabulares (tabular-nums não pega): cada dígito vai numa célula de 1ch
// para o relógio não mudar de largura a cada segundo.
const TimerDigits: React.FC<{ value: string }> = ({ value }) => (
  <>
    {value.split("").map((char, index) =>
      /\d/.test(char) ? (
        <span key={index} className={styles.digit}>
          {char}
        </span>
      ) : (
        char
      ),
    )}
  </>
);

export default TimerDigits;
