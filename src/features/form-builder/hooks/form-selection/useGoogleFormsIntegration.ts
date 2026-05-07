import { useState, useCallback, useRef } from "react";
import { MOCK_GOOGLE_FORMS } from "@/shared/mocks/googleFormsMockData";
import { GoogleAuthState } from "@/features/google-forms/types/google-auth.types";

// Hook para gerenciar integração com Google Forms
// Centraliza autenticação OAuth e busca de formulários do Google
export const useGoogleFormsIntegration = () => {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [loadingGoogleForms, setLoadingGoogleForms] = useState(false);
  const [googleAuth, setGoogleAuth] = useState<GoogleAuthState>({
    isAuthenticated: false,
    googleForms: [],
    hasMore: false,
    nextPageToken: null,
  });

  // Ref para controlar se já buscou forms após autenticação
  const hasFetchedInitialForms = useRef(false);

  /**
   * AUTENTICAÇÃO
   * Fluxo real: abre popup OAuth, obtém código, troca por token no backend
   * Simulação: timeout + retorna sucesso + busca inicial de forms
   */
  const authenticateWithGoogle = useCallback(async (): Promise<boolean> => {
    setIsAuthenticating(true);
    try {
      console.log("[GoogleForms] Iniciando autenticação Google OAuth");

      // Simula popup OAuth + troca de tokens no backend
      // Real: window.open(oauthUrl) → callback → POST /auth/google/callback
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("[GoogleForms] Autenticação concluída com sucesso");

      // IMPORTANTE: Busca primeira página de forms automaticamente
      // Isso evita o problema de state assíncrono
      await fetchInitialGoogleForms();

      return true;
    } catch (error) {
      console.error("[GoogleForms] Erro na autenticação:", error);
      setGoogleAuth({
        isAuthenticated: false,
        googleForms: [],
        hasMore: false,
        nextPageToken: null,
      });
      return false;
    } finally {
      setIsAuthenticating(false);
    }
  }, []);

  // BUSCA INICIAL DE FORMS
  // Carrega primeira página de formulários
  const fetchInitialGoogleForms = useCallback(async () => {
    if (hasFetchedInitialForms.current) return;

    setLoadingGoogleForms(true);
    try {
      console.log("[GoogleForms] Buscando formulários iniciais");

      // Simula: GET /api/google-forms?pageSize=6
      // Real: backend usa access_token para chamar Google Forms API
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const pageSize = 6;
      const firstPageForms = MOCK_GOOGLE_FORMS.slice(0, pageSize);
      const hasMore = MOCK_GOOGLE_FORMS.length > pageSize;

      setGoogleAuth({
        isAuthenticated: true,
        googleForms: firstPageForms,
        hasMore,
        nextPageToken: hasMore ? "page_2" : null,
      });

      hasFetchedInitialForms.current = true;
      console.log(`[GoogleForms] ${firstPageForms.length} formulários carregados`);
    } catch (error) {
      console.error("[GoogleForms] Erro ao buscar formulários:", error);
      // Mantém autenticado mas sem forms
      setGoogleAuth({
        isAuthenticated: true,
        googleForms: [],
        hasMore: false,
        nextPageToken: null,
      });
    } finally {
      setLoadingGoogleForms(false);
    }
  }, []);

  // BUSCA MAIS FORMULÁRIOS (Paginação)
  const fetchMoreGoogleForms = useCallback(async () => {
    if (!googleAuth.isAuthenticated || !googleAuth.hasMore || loadingGoogleForms) {
      return;
    }

    setLoadingGoogleForms(true);
    try {
      console.log("[GoogleForms] Carregando mais formulários...");

      // Simula: GET /api/google-forms?pageToken=page_2&pageSize=6
      await new Promise((resolve) => setTimeout(resolve, 800));

      const currentCount = googleAuth.googleForms.length;
      const pageSize = 6;
      const nextPageForms = MOCK_GOOGLE_FORMS.slice(
        currentCount,
        currentCount + pageSize
      );
      const hasMore = currentCount + nextPageForms.length < MOCK_GOOGLE_FORMS.length;

      setGoogleAuth((prev) => ({
        ...prev,
        googleForms: [...prev.googleForms, ...nextPageForms],
        hasMore,
        nextPageToken: hasMore ? `page_${Math.ceil((currentCount + pageSize) / pageSize) + 1}` : null,
      }));

      console.log(`[GoogleForms] +${nextPageForms.length} formulários carregados`);
    } catch (error) {
      console.error("[GoogleForms] Erro ao carregar mais formulários:", error);
    } finally {
      setLoadingGoogleForms(false);
    }
  }, [googleAuth.isAuthenticated, googleAuth.hasMore, googleAuth.googleForms.length, loadingGoogleForms]);

  // DESCONECTAR
  // Limpa autenticação e dados
  const disconnectGoogle = useCallback(() => {
    console.log("[GoogleForms] Desconectando do Google");
    setGoogleAuth({
      isAuthenticated: false,
      googleForms: [],
      hasMore: false,
      nextPageToken: null,
    });
    hasFetchedInitialForms.current = false;
    setIsAuthenticating(false);
    setLoadingGoogleForms(false);
  }, []);

  return {
    googleAuth,
    isAuthenticating,
    loadingGoogleForms,
    authenticateWithGoogle,
    fetchMoreGoogleForms,
    disconnectGoogle,
  };
};