import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import {
  CurrentBuildFormProvider,
  useCurrentBuildForm,
} from "@/features/form-builder/contexts/CurrentBuildFormContext";
import { FormBuilderThemeProvider } from "@/features/form-builder/contexts/FormBuilderThemeContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import ViewFormStructure from "@/features/form-builder/components/ViewFormStructure";
import {
  CollaborationEnabledProvider,
  useCollaborationEnabled,
} from "@/shared/hooks/collaboration/CollaborationEnabledContext";
import { isPresenceEnabled } from "@/features/events/helpers/presenceSetting.helper";
import { setEventDefaultQuestionsRequiredOverride } from "@/app/stores/form-builder/helpers/formGlobalSettingsCache.helpers";
import { useMarkFormBuilderEntry } from "@/features/form-builder/hooks/navigation/useExitFormBuilder";
import { isFormEditorRole } from "@/shared/utils/permissions/formEditorRole";

// Só deixa o editor (BuilderWorkspaceRoutes) e o preview real
// (FormPreviewRoutes) abrirem pro dono do form. Quem não é dono nunca edita
// — vê sempre o modo de visualização (ViewFormStructure), independente de
// qual sub-rota tentou acessar. Enquanto o form ainda está carregando,
// mantém o <Outlet/> normal: o enforcement de verdade (404 pra rascunho/
// privado de outro dono) é responsabilidade do backend
// (`assertFormViewAccess`), isso aqui é só gating de UI.
//
// Usa `ownerId` (fonte de verdade de dono pro backend, ver
// `assertSingleFormOwnership`) — NUNCA `createdBy`: esse último é só
// trilha de auditoria, frequentemente ausente/nulo em forms existentes, e
// comparar contra ele liberaria o editor pra qualquer
// visitante sempre que `createdBy` estivesse vazio.
// Forms `type:"event"` não têm `ownerId` (dono é o evento/projeto,
// permissão já resolvida pelo middleware de rota) — sempre liberado aqui.
const CurrentFormAccessGate = () => {
  const { currentForm, isLoading } = useCurrentBuildForm();
  const { user } = useUser();
  const { socket } = useSocket();
  const showPresence = useCollaborationEnabled();

  const isOwner =
    isLoading || !currentForm || currentForm.type === "event" || !user
      ? true
      : currentForm.ownerId === user.id;

  // Presença no builder: banner "Sessões de Edição Ativas" (overview) e avatares de quem edita (listas/pill/toast) —
  // conta esse form como "sendo editado agora" enquanto o dono está em
  // qualquer sub-rota (editor, templates, settings, preview real) dentro
  // dele. Quem só está em ViewFormStructure (não-dono) nunca anuncia: ver
  // essa tela não é "construir". O Avaliador também não: ele só lê o form do evento.
  const formId = currentForm?.id;
  const announcesPresence = isOwner && isFormEditorRole(user?.role);
  useEffect(() => {
    if (!socket || !announcesPresence || !formId) return;

    socket.emit("form:join", { formId, showPresence });
    return () => {
      socket.emit("form:leave", { formId });
    };
  }, [socket, announcesPresence, formId, showPresence]);

  return isOwner ? <Outlet /> : <ViewFormStructure />;
};

// Configurações do EVENTO que valem enquanto um formulário dele está aberto no builder (ausente = vale o pessoal/ligado;
// form avulso nunca tem; enquanto o evento não carregou vale o padrão):
// - `collaboration.presence.formBuilder`: presença de colaboração;
// - `formBuilder.defaultQuestionsRequired`: padrão de "obrigatória" das perguntas novas.
const BuilderEventSettingsGate = ({ children }: { children: React.ReactNode }) => {
  const { currentForm, relatedEvent } = useCurrentBuildForm();
  const isEventForm = currentForm?.type === "event";
  const presenceEnabled = !isEventForm || isPresenceEnabled(relatedEvent?.settings, "formBuilder");
  const questionsRequired = isEventForm ? relatedEvent?.settings?.formBuilder?.defaultQuestionsRequired : null;

  useEffect(() => {
    setEventDefaultQuestionsRequiredOverride(questionsRequired ?? null);
    return () => setEventDefaultQuestionsRequiredOverride(null);
  }, [questionsRequired]);

  return <CollaborationEnabledProvider value={presenceEnabled}>{children}</CollaborationEnabledProvider>;
};

// Estrutura base do formulário atual compartilhada entre Workspace e Preview
const CurrentFormStructure = () => {
  // Tela de onde o form foi aberto: destino do botão de sair (useExitFormBuilder)
  useMarkFormBuilderEntry();
  return (
    <CurrentBuildFormProvider>
      <BuilderEventSettingsGate>
        <FormBuilderThemeProvider>
          <CurrentFormAccessGate />
        </FormBuilderThemeProvider>
      </BuilderEventSettingsGate>
    </CurrentBuildFormProvider>
  );
};

export default CurrentFormStructure;
