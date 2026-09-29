import React from "react";
import HoverInfoIconWrap from "../HoverInfoIconWrap";
import { HoverManyInfoIconWrapProps } from "./types";
import {
  getAttentionMessageKey,
  getAttentionMessageText,
} from "@/shared/types/ui/attentionMessage.types";
import styles from "./HoverManyInfoIconWrap.module.scss";

// Mesmo ícone/popover de HoverInfoIconWrap, mas pra quando o item pode ter
// mais de uma mensagem de atenção ao mesmo tempo (ex.: projeto sem
// formulário vinculado E sem disciplina) — evita empilhar vários ícones na
// mesma célula/card.
const HoverManyInfoIconWrap: React.FC<HoverManyInfoIconWrapProps> = ({
  messages,
  title,
  ...rest
}) => {
  if (messages.length === 0) return null;

  const description =
    messages.length === 1 ? (
      getAttentionMessageText(messages[0])
    ) : (
      <ul className={styles.messageList}>
        {messages.map((message, index) => (
          <li key={getAttentionMessageKey(message, index)}>
            {getAttentionMessageText(message)}
          </li>
        ))}
      </ul>
    );

  return <HoverInfoIconWrap {...rest} title={title} description={description} />;
};

export default HoverManyInfoIconWrap;
