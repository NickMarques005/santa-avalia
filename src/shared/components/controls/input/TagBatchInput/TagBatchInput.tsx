import React, { useRef, useState } from "react";
import styles from "./TagBatchInput.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { IoMdClose } from "react-icons/io";
import { LuPlus } from "react-icons/lu";
import { TagBatchInputProps } from "./types";

const TagBatchInput: React.FC<TagBatchInputProps> = ({
  id,
  staged,
  onAddStaged,
  onRemoveStaged,
  onCommit,
  commitLabel = "Adicionar",
  placeholder = "Digite e pressione Enter...",
  maxTagLength = 60,
  hint,
  dismissibleHint = false,
}) => {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const pushTag = (raw: string) => {
    const text = raw.trim().slice(0, maxTagLength);
    if (!text) return;
    onAddStaged(text);
    setValue("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      pushTag(value);
    } else if (e.key === "Backspace" && value === "" && staged.length > 0) {
      onRemoveStaged(staged.length - 1);
    }
  };

  return (
    <div className={styles.inputWrapper}>
      <div className={styles.inputRow}>
        <div className={styles.stagedList} aria-label="Tags adicionadas">
          {staged.map((t, i) => (
            <div className={styles.stagedPill} key={`${t}-${i}`}>
              <span className={styles.pillText}>{t}</span>
              <button
                type="button"
                className={styles.stagedRemove}
                onClick={() => onRemoveStaged(i)}
                aria-label={`Remover ${t}`}
              >
                <IoMdClose size={14} color="#fff" />
              </button>
            </div>
          ))}
          <input
            id={id}
            name={id}
            ref={inputRef}
            className={styles.input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={staged.length === 0 ? placeholder : ""}
          />
        </div>

        {onCommit && (
          <Button
            leftIcon={LuPlus}
            onClick={onCommit}
            disabled={staged.length === 0}
          >
            {commitLabel}
          </Button>
        )}
      </div>

      {hint && (
        <InfoMessage
          title="Dica:"
          description={hint}
          compact
          dismissible={dismissibleHint}
        />
      )}
    </div>
  );
};

export default TagBatchInput;
