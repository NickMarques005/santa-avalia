import clsx from "clsx";
import styles from "./FieldErrorMessage.module.scss";
import { FieldErrorMessageProps } from "./types";

// Mesmo texto/estilo de erro inline do FormInputField (showErrorBalloon={false}),
// mas desacoplado de qualquer input — pra sinalizar erros que não têm um
// campo único associado (ex: "adicione ao menos um membro" de um field array).
const FieldErrorMessage: React.FC<FieldErrorMessageProps> = ({
  message,
  color = "default",
  className,
}) => {
  if (!message) return null;

  return (
    <span className={clsx(styles.errorMessage, styles[color], className)}>
      {message}
    </span>
  );
};

export default FieldErrorMessage;
