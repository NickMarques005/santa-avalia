// Tipos ambientes mínimos e manuais pra Google Identity Services (GIS) e
// Google Picker — sem dependência de @types/gapi.picker (nenhuma existia
// antes, evita mismatch de versão pra uma única feature). Mantido num único
// arquivo: uma segunda redeclaração de `Window.google` em outro arquivo
// exigiria os membros baterem exatamente, ou o merge de interface conflita.
// Tudo dentro de `declare global` (não em module scope) pra ficar acessível
// por nome em qualquer arquivo, sem import.
export {};

declare global {
  interface GoogleTokenResponse {
    access_token: string;
    expires_in: number;
    scope: string;
    token_type: string;
    error?: string;
    error_description?: string;
  }

  interface GoogleTokenClient {
    requestAccessToken: (overrideConfig?: { prompt?: string }) => void;
  }

  interface GoogleAccountsOAuth2 {
    initTokenClient: (config: {
      client_id: string;
      scope: string;
      callback: (response: GoogleTokenResponse) => void;
      error_callback?: (error: { type: string; message?: string }) => void;
    }) => GoogleTokenClient;
    revoke: (accessToken: string, callback?: () => void) => void;
  }

  interface GooglePickerDocumentThumbnail {
    url: string;
    width?: number;
    height?: number;
  }

  interface GooglePickerDocument {
    id: string;
    name: string;
    mimeType?: string;
    iconUrl?: string;
    thumbnails?: GooglePickerDocumentThumbnail[];
  }

  interface GooglePickerResponseObject {
    action: string;
    docs?: GooglePickerDocument[];
  }

  interface GooglePickerView {
    setFileIds?: (ids: string[]) => GooglePickerView;
  }

  interface GooglePickerBuilder {
    addView: (view: GooglePickerView | string) => GooglePickerBuilder;
    enableFeature: (feature: string) => GooglePickerBuilder;
    setOAuthToken: (token: string) => GooglePickerBuilder;
    setDeveloperKey: (key: string) => GooglePickerBuilder;
    setAppId: (appId: string) => GooglePickerBuilder;
    setCallback: (cb: (data: GooglePickerResponseObject) => void) => GooglePickerBuilder;
    build: () => { setVisible: (visible: boolean) => void };
  }

  interface GooglePickerNamespace {
    PickerBuilder: new () => GooglePickerBuilder;
    DocsView: new (viewId?: string) => GooglePickerView;
    ViewId: { FORMS: string };
    Feature: { MULTISELECT_ENABLED: string };
    Action: { PICKED: string; CANCEL: string };
  }

  interface Window {
    google?: {
      accounts: { oauth2: GoogleAccountsOAuth2 };
      picker: GooglePickerNamespace;
    };
    gapi?: {
      load: (api: string, opts: { callback: () => void; onerror?: () => void }) => void;
    };
  }
}
