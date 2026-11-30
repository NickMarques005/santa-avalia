// A descoberta de forms é feita pelo Google Picker —
// não há listagem paginada própria, então os campos
// antigos (googleForms/hasMore/nextPageToken) saem daqui.
export interface GoogleAuthState {
  isAuthenticated: boolean;
  accessToken: string | null;
}
