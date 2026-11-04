import React from "react";
import { splitActivityMessage } from "@/features/activities/helpers/activityMarkup.helpers";
import type { ActivityMessageProps } from "./types";
import styles from "./ActivityMessage.module.scss";

/**
 * Mensagem de atividade com os recursos em negrito. Devolve um fragmento (texto + <strong>), então entra
 * dentro do elemento que cada card já usa (<p>, <span>) sem mudar o layout nem a truncagem.
 */
const ActivityMessage: React.FC<ActivityMessageProps> = ({ message }) => (
  <>
    {splitActivityMessage(message).map((part, index) =>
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

export default ActivityMessage;
