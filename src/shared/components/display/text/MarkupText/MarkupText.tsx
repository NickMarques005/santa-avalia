import React from "react";
import { splitInlineMarkup } from "@shared/utils/string/inlineMarkup";
import type { MarkupTextProps } from "./types";
import styles from "./MarkupText.module.scss";

/**
 * Mensagem (atividade, notificação) com os recursos em negrito. Devolve um fragmento (texto + <strong>), então entra
 * dentro do elemento que cada card já usa (<p>, <span>) sem mudar o layout nem a truncagem.
 */
const MarkupText: React.FC<MarkupTextProps> = ({ message }) => (
  <>
    {splitInlineMarkup(message).map((part, index) =>
      part.bold ? (
        <strong key={index} className={styles.strong}>
          {part.text}
        </strong>
      ) : (
        <React.Fragment key={index}>{part.text}</React.Fragment>
      ),
    )}
  </>
);

export default MarkupText;
