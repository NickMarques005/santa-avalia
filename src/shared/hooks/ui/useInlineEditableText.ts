import { useEffect, useState } from "react";
import type React from "react";

export interface UseInlineEditableTextOptions {
  // Valor controlado externo (ex: session.title já resolvido) — sincroniza
  // o buffer local sempre que mudar por fora (ex: outro usuário editou e o
  // valor chegou via socket).
  value: string;
  onCommit: (value: string) => void;
  // Quando false (default), commitar uma string vazia não chama onCommit —
  // reverte pro valor original em vez de "salvar vazio". Útil pra campos
  // como título de sessão, onde vazio deveria significar "voltar a herdar
  // do horário", não "salvar string vazia" (decisão de quem consome: passe
  // true e trate "" no onCommit se vazio for um valor válido).
  allowEmpty?: boolean;
}

// Extraído do padrão de clique-para-editar duplicado inline em
// BuilderSectionCard (Form Builder) — ao contrário daquele, este hook
// efetivamente chama onCommit (BuilderSectionCard nunca persistia o título
// editado, só fechava o modo edição).
export function useInlineEditableText({
  value,
  onCommit,
  allowEmpty = false,
}: UseInlineEditableTextOptions) {
  const [isEditing, setIsEditing] = useState(false);
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    if (!isEditing) setLocalValue(value);
  }, [value, isEditing]);

  const startEditing = () => setIsEditing(true);

  const cancel = () => {
    setLocalValue(value);
    setIsEditing(false);
  };

  const commit = () => {
    setIsEditing(false);
    const trimmed = localValue.trim();
    if (!allowEmpty && trimmed === "") {
      setLocalValue(value);
      return;
    }
    if (trimmed !== value.trim()) {
      onCommit(localValue);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      commit();
    }
    if (e.key === "Escape") {
      e.preventDefault();
      cancel();
    }
  };

  return {
    isEditing,
    localValue,
    setLocalValue,
    startEditing,
    commit,
    cancel,
    handleKeyDown,
  };
}

export default useInlineEditableText;
