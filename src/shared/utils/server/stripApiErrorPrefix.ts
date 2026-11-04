// O backend monta `error` como "(409) Houve um erro - <mensagem>" (ver `handleError`). Para mostrar a mensagem ao
// usuário sem esse prefixo técnico.
const API_ERROR_PREFIX = /^\(\d{3}\)\s+(?:Houve um erro|Erro interno no servidor)\s+-\s+/;

export default function stripApiErrorPrefix(message: string | null | undefined): string {
  return (message ?? "").replace(API_ERROR_PREFIX, "").trim();
}
