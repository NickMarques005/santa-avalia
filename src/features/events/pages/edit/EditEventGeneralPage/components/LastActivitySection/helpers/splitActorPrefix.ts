export interface SplitActorPrefix {
  // Nome do autor quando a mensagem começa com ele (vai em negrito na linha)
  actorName: string | null;
  rest: string;
}

/**
 * Registros antigos trazem o autor em texto puro no início ("Mariana Costa comentou...");
 * separa-o pra destacar. Os novos já vêm com o autor em **negrito** e passam direto.
 */
export function splitActorPrefix(
  message: string,
  actorName?: string | null,
): SplitActorPrefix {
  const name = actorName?.trim();
  if (name && message.startsWith(name)) {
    return { actorName: name, rest: message.slice(name.length).trimStart() };
  }
  return { actorName: null, rest: message };
}
