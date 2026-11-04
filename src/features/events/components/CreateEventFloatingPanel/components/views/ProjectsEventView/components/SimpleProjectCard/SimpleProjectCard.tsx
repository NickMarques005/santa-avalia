import React, { useEffect, useRef, useState } from "react";
import MuiTooltip from "@/shared/mui/components/tooltip/MuiTooltip";
import styles from "./SimpleProjectCard.module.scss";
import { SimpleProjectCardProps } from "./types";
import { FaFolderOpen } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";

const MAX_LENGTH = 100;

const SimpleProjectCard: React.FC<SimpleProjectCardProps> = ({
  id,
  name,
  leaderName,
  onChange,
  onLeaderChange,
  onRemove,
}) => {
  const [editing, setEditing] = useState(false);
  const [chars, setChars] = useState(name?.length ?? 0);
  const [showTooltip, setShowTooltip] = useState(false);
  const editableRef = useRef<HTMLDivElement | null>(null);
  const localTextRef = useRef(name ?? "");

  // Sincroniza DOM quando nome externo muda e não está sendo editado
  useEffect(() => {
    if (
      !editing &&
      editableRef.current &&
      editableRef.current.innerText !== name
    ) {
      editableRef.current.innerText = name || "";
      localTextRef.current = name || "";
      setChars((name || "").length);
      checkTruncation();
    }
  }, [name, editing]);

  useEffect(() => {
    // inicialização do texto do projeto
    if (editableRef.current && editableRef.current.innerText === "") {
      editableRef.current.innerText = name || "";
      localTextRef.current = name || "";
      setChars((name || "").length);
      checkTruncation();
    }
    // observe resize/truncation changes
    const el = editableRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => checkTruncation());
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function placeCaretAtEnd(el?: HTMLElement | null) {
    if (!el) return;
    const range = document.createRange();
    range.selectNodeContents(el);
    range.collapse(false);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
  }

  function clampTextToMax() {
    const el = editableRef.current;
    if (!el) return;
    let text = el.innerText || "";
    if (text.length > MAX_LENGTH) {
      text = text.slice(0, MAX_LENGTH);
      el.innerText = text;
      placeCaretAtEnd(el);
    }
    localTextRef.current = text;
    setChars(text.length);
  }

  function checkTruncation() {
    const el = editableRef.current;
    if (!el) {
      setShowTooltip(false);
      return;
    }
    const truncated = el.scrollHeight > el.clientHeight + 1; // margem
    setShowTooltip(truncated || localTextRef.current.length > MAX_LENGTH);
  }

  const handleInput = () => {
    clampTextToMax();
    // atualizar contador local
    setChars(localTextRef.current.length);
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const paste = (e.clipboardData.getData("text") || "").slice(0, MAX_LENGTH);
    const el = editableRef.current;
    if (!el) return;
    const newText = (el.innerText || "") + paste;
    const truncated = newText.slice(0, MAX_LENGTH);
    el.innerText = truncated;
    localTextRef.current = truncated;
    setChars(truncated.length);
    placeCaretAtEnd(el);
    checkTruncation();
  };

  const handleBlur = () => {
    setEditing(false);
    // sincroniza com pai (aplica trim)
    const final = (localTextRef.current || "").slice(0, MAX_LENGTH).trim();
    localTextRef.current = final;
    if (editableRef.current) editableRef.current.innerText = final;
    setChars(final.length);
    onChange(final);
    checkTruncation();
  };
  const handleFocus = () => {
    setEditing(true);
    // coloca caret no fim
    placeCaretAtEnd(editableRef.current);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    // Enter salva (sem criar nova linha)
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      (editableRef.current as HTMLDivElement | null)?.blur();
      return;
    }
    // limita entrada se já atingiu max (permite backspace, delete, arrows)
    const allowed = [
      "Backspace",
      "Delete",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "Home",
      "End",
      "Tab",
    ];
    const el = editableRef.current;
    const text = el?.innerText ?? "";
    if (!allowed.includes(e.key) && text.length >= MAX_LENGTH) {
      e.preventDefault();
    }
    // Esc cancela (restaura estado externo)
    if (e.key === "Escape") {
      if (editableRef.current) {
        editableRef.current.innerText = name || "";
        localTextRef.current = name || "";
        setChars((name || "").length);
      }
      (editableRef.current as HTMLDivElement | null)?.blur();
    }
  };

  return (
    <div
      className={styles.card}
      data-id={id}
      role="group"
      aria-label={`Projeto ${name}`}
    >
      <div className={styles.iconContainer} aria-hidden>
        <div className={styles.iconCircle}>
          <FaFolderOpen size={18} color={"#fff"} />
        </div>
      </div>

      <div className={styles.body}>
      <MuiTooltip
        title={name || "—"}
        placement="top"
        arrow
        disableHoverListener={!showTooltip}
      >
        <div
          ref={editableRef}
          contentEditable
          suppressContentEditableWarning
          className={`${styles.cardInput} ${editing ? styles.editing : ""}`}
          onInput={handleInput}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          role="textbox"
          aria-label={`Nome do projeto ${name}`}
        />
      </MuiTooltip>

      <input
        type="text"
        className={styles.leaderInput}
        value={leaderName ?? ""}
        maxLength={MAX_LENGTH}
        placeholder="Líder do projeto (opcional)"
        aria-label={`Líder do projeto ${name}`}
        onChange={(e) => onLeaderChange(e.target.value)}
      />
      </div>

      <div className={styles.controls}>
        {editing && (
          <div className={styles.counter} aria-hidden>
            {chars}/{MAX_LENGTH}
          </div>
        )}

        <button
          className={styles.removeBtn}
          onClick={onRemove}
          aria-label={"Remover projeto"}
        >
          <IoMdClose size={16} color="currentColor" />
        </button>
      </div>
    </div>
  );
};

export default SimpleProjectCard;
