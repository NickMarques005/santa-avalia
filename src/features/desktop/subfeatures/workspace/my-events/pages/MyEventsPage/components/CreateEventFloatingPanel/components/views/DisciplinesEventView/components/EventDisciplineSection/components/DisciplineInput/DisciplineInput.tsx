import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useRef, useState } from "react";
import styles from "./DisciplineInput.module.scss";
import { DisciplineInputProps } from "./types";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { IoMdClose } from "react-icons/io";
import { LuPlus } from "react-icons/lu";

const DisciplineInput: React.FC<DisciplineInputProps> = ({
  id,
  staged,
  onAddStaged,
  onRemoveStaged,
  onCommit,
  maxTagLength = 60,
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
      // remove last staged if backspace on empty input
      onRemoveStaged(staged.length - 1);
    }
  };
  return (
    <div className={styles.inputWrapper}>
      <div className={styles.inputRow}>
        <div className={styles.stagedList} aria-hidden={staged.length === 0}>
          {staged.map((t, i) => (
            <div className={styles.stagedPill} key={`${t}-${i}`}>
              <span className={styles.pillText}>{t}</span>
              <button
                type="button"
                className={styles.stagedRemove}
                onClick={() => onRemoveStaged(i)}
                aria-label={`Remover ${t}`}
              >
                <IoMdClose size={14} color={"#FFF"} />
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
            placeholder="Digite suas disciplinas aqui..."
          />
        </div>

        <Button
          leftIcon={LuPlus}
          onClick={onCommit}
          disabled={staged.length === 0}
        >
          {"Adicionar"}
        </Button>
      </div>
      <InfoMessage
        title={"Dica:"}
        description={
          "Você pode adicionar múltiplas disciplinas antes de confirmar."
        }
      />
    </div>
  );
};

export default DisciplineInput;
