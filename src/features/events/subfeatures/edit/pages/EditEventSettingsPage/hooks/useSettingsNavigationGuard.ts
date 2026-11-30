import { useEffect } from "react";
import { useBlocker } from "react-router-dom";
import { LuUndo2 } from "react-icons/lu";
import { useEditEventSettings } from "@/features/events/subfeatures/edit/contexts/EditEventSettingsContext";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";

// Intercepta navegação de rota (trocar de aba, sair do evento) com o form de
// Configurações sujo — mesmo espírito do requestClose do EditEventInfoProvider,
// mas bloqueando navegação real via react-router (useBlocker, data router)
// em vez de só fechar um painel. InternalNavigationProvider (troca entre os
// grupos DENTRO de Configurações) não mexe na URL, então não aciona o blocker.
export function useSettingsNavigationGuard() {
  const { isDirty, cancel } = useEditEventSettings();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const blocker = useBlocker(isDirty);

  useEffect(() => {
    if (blocker.state !== "blocked") return;

    let settled = false;

    void confirmAndRun(
      async () => {
        cancel();
        blocker.proceed();
        return true;
      },
      {
        title: "Descartar alterações?",
        description:
          "Você tem alterações não salvas nas configurações do evento. Deseja descartá-las?",
        confirmText: "Descartar",
        cancelText: "Continuar editando",
        danger: true,
        icon: LuUndo2,
      },
    ).then((confirmed) => {
      settled = true;
      if (!confirmed) blocker.reset();
    });

    return () => {
      // se o efeito for limpo antes do usuário responder (ex: blocker mudou
      // de estado por outro motivo), não deixa o blocker travado sem dono
      if (!settled && blocker.state === "blocked") blocker.reset();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blocker.state]);

  return { confirmationProps };
}

export default useSettingsNavigationGuard;
