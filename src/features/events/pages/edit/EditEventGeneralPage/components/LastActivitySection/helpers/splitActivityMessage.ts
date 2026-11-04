export interface SplitActivityMessage {
  // Nome do autor quando a mensagem começa com ele (vai em negrito na linha)
  actorName: string | null;
  rest: string;
}

/**
 * As mensagens de atividade já vêm como frase completa ("Mariana Costa comentou no
 * projeto X"). Quando começam com o nome do autor, separa-o do resto pra destacar
 * só o nome; senão devolve a frase inteira.
 */
export function splitActivityMessage(
  message: string,
  actorName?: string | null,
): SplitActivityMessage {
  const name = actorName?.trim();
  if (name && message.startsWith(name)) {
    return { actorName: name, rest: message.slice(name.length).trimStart() };
  }
  return { actorName: null, rest: message };
}
