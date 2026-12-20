import { useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { CompleteAppPaths } from "@/shared/constants/paths/app/appPaths";
import { CompleteFormBuilderPaths } from "@/shared/constants/paths/app/form-builder/formBuilderPaths";
import { isFormEditorRole } from "@/shared/utils/permissions/formEditorRole";

// Posição no histórico (o react-router grava `idx` em history.state) da tela em que o form foi aberto.
// Abas, preview e troca de form pelos Recentes ficam depois dela e não contam como "tela anterior".
let entryIdx: number | null = null;

const currentIdx = () => (window.history.state as { idx?: number } | null)?.idx ?? 0;

/** Chamado uma vez ao abrir o form (montagem do CurrentFormStructure). */
export const useMarkFormBuilderEntry = () => {
  useEffect(() => {
    entryIdx = currentIdx();
    return () => {
      entryIdx = null;
    };
  }, []);
};

/**
 * Sair do form: volta para a tela de onde ele foi aberto. Sem tela anterior no app (link direto),
 * cai no início do Form Builder; o Avaliador, que não acessa o Form Builder, cai na Home.
 */
export const useExitFormBuilder = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const canUseFormBuilder = isFormEditorRole(user?.role);

  return useCallback(() => {
    if (entryIdx !== null && entryIdx > 0) {
      navigate(entryIdx - 1 - currentIdx());
      return;
    }
    navigate(canUseFormBuilder ? CompleteFormBuilderPaths.ROOT : CompleteAppPaths.HOME, { replace: true });
  }, [navigate, canUseFormBuilder]);
};
