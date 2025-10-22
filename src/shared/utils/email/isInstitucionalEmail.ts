/**
 * Verifica se um email é institucional (Unisanta ou Santa Cecília).
 * @param email Email a ser verificado.
 * @returns `true` se for institucional, caso contrário `false`.
 */
export function isInstitutionalEmail(email: string): boolean {
  const institutionalDomains = ["unisanta.br", "santacecilia.com.br"];
  return institutionalDomains.some((domain) =>
    new RegExp(`@${domain}$`, "i").test(email)
  );
}