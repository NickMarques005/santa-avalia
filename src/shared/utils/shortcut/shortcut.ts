import {
  KEY_ALIASES,
  KEYBOARD_MODIFIERS,
  TEXT_INPUT_TAGS,
} from "@/shared/constants/shortcuts/default-shortcuts.constants";
import { ShortcutKey } from "@/shared/types/bind-input/shortcut.types";

// Normaliza uma tecla para comparação (lowercase + trim)
export const normalizeKey = (key: string): string => {
  return key.toLowerCase().trim();
};

// Cria uma chave única para o shortcut baseada nas teclas
// (normalizada e ordenada para garantir consistência)
export const createShortcutKey = (keys: ShortcutKey[]): string => {
  return keys.map(normalizeKey).sort().join("+");
};

// Verifica se o elemento é um campo de texto
export const isTextInputActive = (target?: EventTarget | null): boolean => {
  const el = (target as HTMLElement) ?? document.activeElement;
  if (!el) return false;

  const tag = el.tagName?.toLowerCase?.();
  const isContentEditable = (el as HTMLElement).isContentEditable;

  return TEXT_INPUT_TAGS.includes(tag as string) || isContentEditable;
};

// Mapeia alias de teclas para seus valores reais
export const mapKeyAlias = (key: string): string => {
  return KEY_ALIASES[key] ?? key;
};

// Verifica se a tecla esperada corresponde à tecla do evento
const matchesKey = (
  expected: string,
  eventKey: string,
  eventCode: string
): boolean => {
  const mappedExpected = mapKeyAlias(expected);

  // Setas
  if (mappedExpected.startsWith("arrow")) {
    return eventKey === mappedExpected || eventCode === mappedExpected;
  }

  // Dígitos (0-9)
  if (/^[0-9]$/.test(mappedExpected)) {
    const expectedDigitCode = `digit${mappedExpected}`;
    return eventKey === mappedExpected || eventCode === expectedDigitCode;
  }

  // Letras (a-z)
  if (/^[a-z]$/.test(mappedExpected)) {
    const expectedCode = `key${mappedExpected}`;
    return eventKey === mappedExpected || eventCode === expectedCode;
  }

  // Teclas F1-F12
  if (/^f[0-9]+$/.test(mappedExpected)) {
    return eventKey === mappedExpected || eventCode === mappedExpected;
  }

  // Caso genérico
  return eventKey === mappedExpected || eventCode === mappedExpected;
};

// Verifica se o evento de teclado corresponde ao shortcut definido
export const matchesShortcut = (
  event: KeyboardEvent,
  keys: ShortcutKey[]
): boolean => {
  // Modificadores reais pressionados
  const eventHasCtrl = event.ctrlKey || event.metaKey;
  const eventHasShift = event.shiftKey;
  const eventHasAlt = event.altKey;

  // Normaliza todas as teclas esperadas
  const normalizedKeys = keys.map(normalizeKey);

  // Verifica quais modificadores são esperados
  const expectedHasCtrl = normalizedKeys.some((k) =>
    (KEYBOARD_MODIFIERS.CTRL as readonly string[]).includes(k)
  );
  const expectedHasShift = normalizedKeys.some((k) =>
    (KEYBOARD_MODIFIERS.SHIFT as readonly string[]).includes(k)
  );
  const expectedHasAlt = normalizedKeys.some((k) =>
    (KEYBOARD_MODIFIERS.ALT as readonly string[]).includes(k)
  );

  // Modificadores devem bater exatamente
  if (expectedHasCtrl !== eventHasCtrl) return false;
  if (expectedHasShift !== eventHasShift) return false;
  if (expectedHasAlt !== eventHasAlt) return false;

  // Filtra apenas teclas principais (não-modificadores)
  const allModifiers = [
    ...(KEYBOARD_MODIFIERS.CTRL as readonly string[]),
    ...(KEYBOARD_MODIFIERS.SHIFT as readonly string[]),
    ...(KEYBOARD_MODIFIERS.ALT as readonly string[]),
  ];

  const expectedNonModifiers = normalizedKeys.filter(
    (k) => !allModifiers.includes(k)
  );

  // Se só há modificadores, já está correto
  if (expectedNonModifiers.length === 0) {
    return true;
  }

  // Prepara valores do evento
  const eventKey = (event.key || "").toLowerCase();
  const eventCode = (event.code || "").toLowerCase();

  // Verifica se todas as teclas principais correspondem
  return expectedNonModifiers.every((expected) =>
    matchesKey(expected, eventKey, eventCode)
  );
};

// Verifica se é um atalho global que deve funcionar mesmo em inputs
export const isGlobalShortcut = (event: KeyboardEvent): boolean => {
  const hasModifier = event.ctrlKey || event.metaKey;
  if (!hasModifier) return false;

  const key = event.key?.toLowerCase();
  return ["s", "z", "y"].includes(key);
};
