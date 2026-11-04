import React from "react";
import clsx from "clsx";
import { TbMessage } from "react-icons/tb";
import CustomTextAreaField from "@/shared/components/controls/textarea/CustomTextAreaField";
import { useSubmitWithScoring } from "@/app/contexts/local/response-form/SubmitWithScoringContext";
import styles from "./GeneralCommentField.module.scss";

// Mesmo teto do servidor (`GENERAL_FEEDBACK_MAX_LENGTH`).
const GENERAL_COMMENT_MAX_LENGTH = 2000;

/**
 * Comentário geral opcional sobre o projeto, no painel "Concluir avaliação". Não é uma pergunta do formulário:
 * não entra em numeração, progresso, validação nem nota. Só aparece quando o formulário permite.
 */
const GeneralCommentField: React.FC = () => {
  const { generalCommentEnabled, generalComment, setGeneralComment, isSubmitting } = useSubmitWithScoring();

  if (!generalCommentEnabled) return null;

  return (
    <div className={styles.field}>
      <CustomTextAreaField
        id="evaluation-general-comment"
        label="Comentário geral (opcional)"
        labelIcon={TbMessage}
        labelIconSize={16}
        value={generalComment}
        onChange={(event) => setGeneralComment(event.target.value)}
        placeholder="Deixe um comentário sobre o projeto, se quiser..."
        disabled={isSubmitting}
        rows={4}
        maxLength={GENERAL_COMMENT_MAX_LENGTH}
        showCharCount
        textareaClassName={clsx("theme-input-border", "theme-input-focus")}
        charCountClassName="theme-text-muted"
      />
    </div>
  );
};

export default GeneralCommentField;
