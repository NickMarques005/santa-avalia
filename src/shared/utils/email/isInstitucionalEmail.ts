// E-mail institucional = domínio exatamente igual a um dos domínios das regras de acesso (`aluno.unisanta.br` não conta).
export function isInstitutionalEmail(email: string, domains: string[]): boolean {
  const domain = email.split("@")[1]?.trim().toLowerCase();
  return !!domain && domains.includes(domain);
}
