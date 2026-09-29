import React, { useState } from "react";
import { LuPlus, LuX } from "react-icons/lu";
import clsx from "clsx";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import type { TaskChecklistItem } from "@/features/tasks/types/task.types";
import { ChecklistFieldProps } from "./types";
import styles from "./ChecklistField.module.scss";

// Editor simples de subitens (checklist) de uma task — cada item é
// {id,label,done}, adicionado localmente e só persistido quando o form for
// salvo (create/update de task). Sem endpoint próprio pra checklist.
const ChecklistField: React.FC<ChecklistFieldProps> = ({ value, onChange, disabled, allowCheck = true }) => {
  const [draft, setDraft] = useState("");

  const handleAdd = () => {
    const label = draft.trim();
    if (!label) return;
    const item: TaskChecklistItem = { id: crypto.randomUUID(), label, done: false };
    onChange([...value, item]);
    setDraft("");
  };

  const handleToggle = (id: string) => {
    onChange(value.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  };

  const handleRemove = (id: string) => {
    onChange(value.filter((item) => item.id !== id));
  };

  return (
    <div className={styles.wrapper}>
      {value.length > 0 && (
        <div className={styles.list}>
          {value.map((item) => (
            <div key={item.id} className={styles.item}>
              <DefaultCheckbox
                checked={item.done}
                onChange={() => handleToggle(item.id)}
                ariaLabel={
                  allowCheck
                    ? item.done
                      ? `Desmarcar ${item.label}`
                      : `Concluir ${item.label}`
                    : `Só é possível concluir ${item.label} depois de criar a tarefa`
                }
                size={16}
                disabled={disabled || !allowCheck}
              />
              <span className={clsx(styles.itemLabel, item.done && styles.itemLabelDone)}>
                {item.label}
              </span>
              <IconToggleButton
                icon={LuX}
                iconSize={12}
                ariaLabel={`Remover ${item.label}`}
                title="Remover item"
                variant="ghost"
                scheme="neutral"
                size="xs"
                onClick={() => handleRemove(item.id)}
                disabled={disabled}
              />
            </div>
          ))}
        </div>
      )}

      <div className={styles.addRow}>
        <input
          className={styles.addInput}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAdd();
            }
          }}
          placeholder="Adicionar item do checklist..."
          disabled={disabled}
          maxLength={200}
        />
        <IconToggleButton
          icon={LuPlus}
          iconSize={14}
          ariaLabel="Adicionar item"
          title="Adicionar item"
          variant="filled"
          scheme="primary"
          size="sm"
          onClick={handleAdd}
          disabled={disabled || !draft.trim()}
        />
      </div>
    </div>
  );
};

export default ChecklistField;
