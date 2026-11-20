import React, { useCallback, useId, useState } from "react";
import { useBlocker, type BlockerFunction } from "react-router-dom";
import { LuFileText } from "react-icons/lu";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import { useFormGlobalSettings } from "@/app/contexts/global/app/form/FormGlobalSettingsContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { CompleteBuildFormPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import { requestFormSessionClose } from "@/features/form-builder/hooks/useOpenFormSession";

const BUILDER_PATH_PREFIX = CompleteBuildFormPaths.ROOT.replace(":id", "");

/**
 * Com a preferência "perguntar", segura a navegação para fora do builder e pergunta se o form fica aberto
 * (atalho flutuante) ou fecha. Só rotas do app: fechar a aba/recarregar sai do app e não passa por aqui.
 * X/Esc/fundo cancelam a saída e o usuário continua no builder.
 */
const FormBuilderExitGuard: React.FC = () => {
  const { user } = useUser();
  const { settings, updateSettings } = useFormGlobalSettings();
  const ask = !!user && (settings?.formSessionOnExit ?? "ask") === "ask";
  const rememberId = useId();
  const [remember, setRemember] = useState(false);

  const shouldBlock = useCallback<BlockerFunction>(
    ({ nextLocation }) => ask && !nextLocation.pathname.startsWith(BUILDER_PATH_PREFIX),
    [ask],
  );
  const blocker = useBlocker(shouldBlock);

  const leave = (choice: "keep" | "close") => {
    if (blocker.state !== "blocked") return;
    if (remember) updateSettings({ formSessionOnExit: choice });
    if (choice === "close") requestFormSessionClose();
    setRemember(false);
    blocker.proceed();
  };

  const stay = () => {
    setRemember(false);
    if (blocker.state === "blocked") blocker.reset();
  };

  return (
    <ConfirmationFloatingPanel
      isOpen={blocker.state === "blocked"}
      onClose={stay}
      onCancel={() => leave("keep")}
      onConfirm={() => leave("close")}
      title="Sair do formulário?"
      description="Mantenha o formulário aberto para voltar de onde parou quando quiser, ou feche se já terminou. Nenhuma alteração será perdida."
      cancelText="Manter aberto"
      confirmText="Fechar formulário"
      danger={false}
      icon={LuFileText}
    >
      <CheckboxRow id={rememberId} label="Não perguntar novamente" checked={remember} onChange={setRemember} />
    </ConfirmationFloatingPanel>
  );
};

export default FormBuilderExitGuard;
