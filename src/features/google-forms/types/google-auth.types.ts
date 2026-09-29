// Simplificado em 2026-09-05: a descoberta de forms passou a ser via
// Google Picker (RDN "Importacao e Exportacao Google Forms", decisão 7
// revisada) — não há mais listagem paginada própria, então os campos
// antigos (googleForms/hasMore/nextPageToken) saem daqui.
export interface GoogleAuthState {
  isAuthenticated: boolean;
  accessToken: string | null;
}
