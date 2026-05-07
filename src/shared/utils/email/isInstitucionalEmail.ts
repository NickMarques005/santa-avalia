// Verifica se um email é institucional (Unisanta ou Santa Cecília).
export function isInstitutionalEmail(email: string): boolean {
  const institutionalDomains = ["unisanta.br", "santacecilia.com.br"];
  return institutionalDomains.some((domain) =>
    new RegExp(`@${domain}$`, "i").test(email)
  );
}