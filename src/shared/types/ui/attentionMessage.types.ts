// Mensagem de alerta/atenção associada a um item de lista (projeto,
// formulário, etc.) — string simples no caso comum, ou { value, message }
// quando o consumidor precisa de um identificador estável além do texto
// (ex.: já usado como key de lista, ou pra distinguir a origem do alerta).
export type AttentionMessage = string | { value: string; message: string };

export const getAttentionMessageText = (item: AttentionMessage): string =>
  typeof item === "string" ? item : item.message;

export const getAttentionMessageKey = (
  item: AttentionMessage,
  index: number,
): string =>
  typeof item === "string" ? `${index}-${item}` : item.value;
