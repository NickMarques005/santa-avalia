import React from "react";
import clsx from "clsx";
import styles from "./ResponseOtherInput.module.scss";
import { OTHER_MAX_LENGTH } from "@/shared/lib/validation/question-answer-validation";

interface ResponseOtherInputProps {
  id: string;
  value: string;
  onChange: (text: string) => void;
  readOnly?: boolean;
  className?: string;
}

/** Texto livre da opção "Outro" (aparece abaixo da lista quando ela está selecionada). */
const ResponseOtherInput: React.FC<ResponseOtherInputProps> = ({
  id,
  value,
  onChange,
  readOnly = false,
  className,
}) => (
  <input
    id={id}
    type="text"
    autoComplete="off"
    className={clsx(styles.input, "theme-input-focus", className)}
    value={value}
    maxLength={OTHER_MAX_LENGTH}
    placeholder="Descreva sua resposta"
    readOnly={readOnly}
    onChange={(event) => onChange(event.target.value)}
  />
);

export default ResponseOtherInput;
