import { useCallback, useRef, useState } from "react";
import { loadScript } from "@/shared/utils/dom/loadScript";
import {
  GIS_SCRIPT_SRC,
  GOOGLE_DRIVE_FILE_SCOPE,
  GOOGLE_FORMS_OAUTH_CLIENT_ID,
} from "@/resources/google/GoogleFormsConfig";

export interface UseGoogleFormsAuthenticationResult {
  accessToken: string | null;
  isAuthenticated: boolean;
  isAuthenticating: boolean;
  connect: () => Promise<string>;
  disconnect: () => void;
}

// Popup OAuth próprio (Google Identity Services), nunca reaproveitando o
// login do app (RDN "Importacao e Exportacao Google Forms", decisão 4).
// Token de curta duração, uso pontual, nunca persistido (decisão 5) — só
// vive em useState, nada de localStorage/sessionStorage.
//
// `scope` é parametrizável (default = escopo de leitura do fluxo de
// importação) pra permitir o mesmo hook pedir o escopo de escrita
// `forms.body` no fluxo de exportação (Parte C) — cada chamada do hook tem
// seu próprio `tokenClientRef`, então import e export nunca compartilham
// client/token entre si.
export const useGoogleFormsAuthentication = (
  scope: string = GOOGLE_DRIVE_FILE_SCOPE,
): UseGoogleFormsAuthenticationResult => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const tokenClientRef = useRef<GoogleTokenClient | null>(null);
  const pendingRef = useRef<{ resolve: (token: string) => void; reject: (error: Error) => void } | null>(null);

  const ensureTokenClient = useCallback(async (): Promise<GoogleTokenClient> => {
    if (tokenClientRef.current) return tokenClientRef.current;

    await loadScript(GIS_SCRIPT_SRC);

    const client = window.google!.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_FORMS_OAUTH_CLIENT_ID,
      scope,
      callback: (response) => {
        const pending = pendingRef.current;
        pendingRef.current = null;
        if (!pending) return;

        if (response.error) {
          pending.reject(new Error(response.error_description || response.error));
          return;
        }
        setAccessToken(response.access_token);
        pending.resolve(response.access_token);
      },
      error_callback: (error) => {
        const pending = pendingRef.current;
        pendingRef.current = null;
        pending?.reject(new Error(error.message || `Falha na conexão com o Google (${error.type})`));
      },
    });

    tokenClientRef.current = client;
    return client;
  }, [scope]);

  const connect = useCallback(async (): Promise<string> => {
    setIsAuthenticating(true);
    try {
      const client = await ensureTokenClient();
      return await new Promise<string>((resolve, reject) => {
        pendingRef.current = { resolve, reject };
        client.requestAccessToken();
      });
    } finally {
      setIsAuthenticating(false);
    }
  }, [ensureTokenClient]);

  const disconnect = useCallback(() => {
    if (accessToken && window.google) {
      window.google.accounts.oauth2.revoke(accessToken, () => {});
    }
    setAccessToken(null);
  }, [accessToken]);

  return {
    accessToken,
    isAuthenticated: !!accessToken,
    isAuthenticating,
    connect,
    disconnect,
  };
};
