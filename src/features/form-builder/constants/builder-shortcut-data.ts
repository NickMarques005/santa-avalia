import { BuilderShortcutGroup } from "../types/builder-shortcut.types";

// Dados dos atalhos do Form Builder
// Mapeamento para exibição no painel de atalhos

export const BUILDER_SHORTCUTS_DATA: BuilderShortcutGroup[] = [
  {
    category: "navigation",
    categoryLabel: "Navegação",
    shortcuts: [
      { actionLabel: "Ir para a próxima questão", keys: ["Ctrl", "J"] },
      { actionLabel: "Ir para a questão anterior", keys: ["Ctrl", "K"] },
      { actionLabel: "Ir para a primeira questão", keys: ["Ctrl", "Home"] },
      { actionLabel: "Ir para a última questão", keys: ["Ctrl", "End"] },
      { actionLabel: "Mover para a seção Formulário", keys: ["Ctrl", "Shift", "1"] },
      { actionLabel: "Mover para a seção Templates", keys: ["Ctrl", "Shift", "2"] },
      { actionLabel: "Mover para a seção Configurações", keys: ["Ctrl", "Shift", "3"] },
    ],
  },
  {
    category: "file-commands",
    categoryLabel: "Comandos de Arquivo",
    shortcuts: [
      { actionLabel: "Fazer uma cópia", keys: ["Ctrl", "D"] },
      { actionLabel: "Imprimir", keys: ["Ctrl", "P"] },
      { actionLabel: "Salvar (autosave sempre ativo)", keys: ["Ctrl", "S"] },
    ],
  },
  {
    category: "menus",
    categoryLabel: "Menus",
    shortcuts: [
      { actionLabel: "Mostrar atalhos do teclado", keys: ["Ctrl", "/"] },
      { actionLabel: "Abrir painel de tema", keys: ["Ctrl", "Alt", "T"] },
      { actionLabel: "Visualizar preview", keys: ["Ctrl", "Shift", "P"] },
      { actionLabel: "Publicar formulário", keys: ["Ctrl", "Enter"] },
    ],
  },
  {
    category: "form-actions",
    categoryLabel: "Ações do Formulário",
    shortcuts: [
      { actionLabel: "Adicionar nova questão", keys: ["Alt", "I"] },
      { actionLabel: "Adicionar nova questão (alternativo)", keys: ["Alt", "Q"] },
      { actionLabel: "Adicionar nova seção", keys: ["Alt", "Shift", "I"] },
      { actionLabel: "Duplicar item selecionado", keys: ["Ctrl", "Shift", "D"] },
      { actionLabel: "Excluir item selecionado", keys: ["Delete"] },
      { actionLabel: "Mover item para cima", keys: ["Ctrl", "↑"] },
      { actionLabel: "Mover item para baixo", keys: ["Ctrl", "↓"] },
    ],
  },
  {
    category: "media-alignment",
    categoryLabel: "Alinhamento de Mídia",
    shortcuts: [
      { actionLabel: "Alinhar à esquerda", keys: ["Ctrl", "Shift", "L"] },
      { actionLabel: "Alinhar ao centro", keys: ["Ctrl", "Shift", "C"] },
      { actionLabel: "Alinhar à direita", keys: ["Ctrl", "Shift", "R"] },
    ],
  },
  {
    category: "editing",
    categoryLabel: "Edição",
    shortcuts: [
      { actionLabel: "Desfazer", keys: ["Ctrl", "Z"] },
      { actionLabel: "Refazer", keys: ["Ctrl", "Y"] },
      { actionLabel: "Refazer (alternativo)", keys: ["Ctrl", "Shift", "Z"] },
      { actionLabel: "Copiar", keys: ["Ctrl", "C"] },
      { actionLabel: "Recortar", keys: ["Ctrl", "X"] },
      { actionLabel: "Colar Abaixo", keys: ["Ctrl", "V"] },
      { actionLabel: "Mover a opção para cima", keys: ["Ctrl", "Alt", "↑"] },
      { actionLabel: "Mover a opção para baixo", keys: ["Ctrl", "Alt", "↓"] },
    ],
  },
];