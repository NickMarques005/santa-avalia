import { ShortcutKey } from "@/shared/types/bind-input/shortcut.types";

// Atalhos que sempre devem prevenir o comportamento padrão do navegador
// Inclui atalhos nativos do browser que queremos sobrescrever
export const ALWAYS_PREVENT_DEFAULT_SHORTCUTS = [
  "ctrl+n", // Nova janela
  "ctrl+t", // Nova aba (prevenir para usar tema)
  "alt+t", // Menu de ferramentas / Tema
  "ctrl+shift+n", // Janela anônima
  "alt+shift+i", // Nova seção
  "alt+i", // Nova questão
  "alt+q", // Nova questão (alternativo)
  "ctrl+p", // Imprimir
  "ctrl+s", // Salvar
  "ctrl+d", // Favoritar / Duplicar
  "ctrl+f", // Buscar na página
  "ctrl+k", // Barra de busca / Navegação anterior
  "ctrl+j", // Downloads / Navegação próxima
  "ctrl+/", // Atalhos do teclado
  "ctrl+shift+p", // Comando de impressão
  "ctrl+shift+d", // Duplicar item
  "ctrl+shift+l", // Alinhar esquerda
  "ctrl+shift+r", // Alinhar direita
  "ctrl+shift+c", // Alinhar centro
  "ctrl+arrowup", // Mover item para cima
  "ctrl+arrowdown", // Mover item para baixo
  "ctrl+alt+arrowup", // Mover opção para cima
  "ctrl+alt+arrowdown", // Mover opção para baixo
  "ctrl+home", // Ir para primeiro item
  "ctrl+end", // Ir para último item
  "ctrl+enter", // Publicar
] as const;

// Atalhos de edição que devem permitir comportamento nativo quando
// um campo de texto estiver focado (input, textarea, contenteditable)
export const EDITING_SHORTCUTS = [
  "ctrl+z", // Desfazer
  "ctrl+y", // Refazer
  "ctrl+c", // Copiar
  "ctrl+v", // Colar
  "ctrl+x", // Recortar
  "ctrl+a", // Selecionar tudo
  "ctrl+f", // Buscar
] as const;

// Mapeamento de teclas especiais e aliases
export const KEY_ALIASES: Record<string, string> = {
  "↑": "arrowup",
  "↓": "arrowdown",
  "←": "arrowleft",
  "→": "arrowright",
};

// Atalhos globais que funcionam mesmo dentro de inputs
export const GLOBAL_SHORTCUTS_IN_INPUTS = ["s", "z", "y"] as const;

// Modificadores de teclado reconhecidos
export const KEYBOARD_MODIFIERS = {
  CTRL: ["ctrl", "control", "cmd", "meta"],
  SHIFT: ["shift"],
  ALT: ["alt"],
} as const;

// Tipos de elementos que bloqueiam shortcuts por padrão
export const TEXT_INPUT_TAGS: string[] = ["input", "textarea"];

/**
 * Converte string de atalho para array de teclas
 * @example "ctrl+shift+s" → ["ctrl", "shift", "s"]
 */
export const parseShortcutString = (shortcut: string): ShortcutKey[] => {
  return shortcut.split("+").map((k) => k.trim()) as ShortcutKey[];
};

// Cria um Set com todos os atalhos que sempre previnem default
// (já normalizado para comparação)
export const createPreventDefaultSet = (
  normalizer: (keys: ShortcutKey[]) => string
): Set<string> => {
  return new Set(
    ALWAYS_PREVENT_DEFAULT_SHORTCUTS.map((shortcut) =>
      normalizer(parseShortcutString(shortcut))
    )
  );
};

// Cria um Set com todos os atalhos de edição
// (já normalizado para comparação)
export const createEditingShortcutsSet = (
  normalizer: (keys: ShortcutKey[]) => string
): Set<string> => {
  return new Set(
    EDITING_SHORTCUTS.map((shortcut) =>
      normalizer(parseShortcutString(shortcut))
    )
  );
};
