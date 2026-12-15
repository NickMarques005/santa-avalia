import React, { useEffect, useState } from "react";
import type { WebsocketProvider } from "y-websocket";
import type * as Y from "yjs";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import {
  connectFormYjs,
  disconnectFormYjs,
  onFormYjsCanEdit,
  onFormYjsReset,
} from "@/app/stores/form-builder/yjs/formYjsConnection";
import {
  getSectionsYMap,
  hydrateSectionsYMap,
  readSectionsFromYMap,
} from "@/app/stores/form-builder/yjs/formYjsSchema";
import { FormBuilderYjsContext } from "./FormBuilderYjsContext";
import type { FormBuilderYjsProviderProps } from "./types";
import { useFormBuilderAwareness } from "@/features/form-builder/hooks/useFormBuilderAwareness";

/**
 * Ciclo de vida da conexão Yjs do Form Builder: conecta quando um form `type: "event"` termina de carregar
 * e desconecta ao trocar de form ou desmontar.
 *
 * Também faz a ponte Y.Doc → Zustand. Na primeira sincronização, se o doc do servidor está vazio (form
 * recém-criado), hidrata o Y.Doc com o snapshot carregado; senão, puxa a estrutura do Y.Doc para o Zustand e
 * ele vira a fonte de verdade. Depois, toda mudança estrutural remota — de outro colaborador ou de
 * undo/redo local via Y.UndoManager (`slices/history.slice.ts`) — chega ao Zustand por `sectionsMap.observeDeep`.
 *
 * O sentido Zustand → Y.Doc fica em `middlewares/yjsSync.middleware.ts`, chamado pelas actions.
 */
const FormBuilderYjsProvider: React.FC<FormBuilderYjsProviderProps> = ({ children }) => {
  const formId = useFormBuilderStore((state) => state.formData?.id ?? null);
  const formType = useFormBuilderStore((state) => state.formData?.type ?? null);
  const { user } = useUser();

  const [provider, setProvider] = useState<WebsocketProvider | null>(null);
  // Bump quando o servidor recriou o doc (época nova): a conexão antiga já foi descartada — o effect reconecta limpo.
  const [connectionGeneration, setConnectionGeneration] = useState(0);

  useEffect(() => {
    if (formType !== "event" || !formId || !user) {
      setProvider(null);
      return;
    }

    const connection = connectFormYjs(formId, user.id);
    setProvider(connection.provider);

    const sectionsMap = getSectionsYMap(connection.doc);

    const resyncZustandFromDoc = () => {
      useFormBuilderStore
        .getState()
        .setSectionsFromRemote(readSectionsFromYMap(connection.doc));
    };

    const handleSync = (isSynced: boolean) => {
      if (!isSynced) return;
      const localSections = useFormBuilderStore.getState().sections.sections;
      if (sectionsMap.size === 0 && localSections.length > 0) {
        hydrateSectionsYMap(connection.doc, localSections);
      } else {
        resyncZustandFromDoc();
      }
    };

    // Transações locais (`syncFormToYDoc`/`withYjsTransaction`) usam `connection.userId` como origin, e a action
    // já atualizou o Zustand antes delas. Reprocessar esse eco é redundante e reentrante: o `observeDeep` dispara
    // ainda dentro do `doc.transact()`, e uma action em andamento (ex.: `updateSection`, que lê `get()` antes do
    // `set()`) escreveria por cima. Só origins externas passam: outro colaborador ou o resolve de imagem do
    // backend (`IMAGE_RESOLVE_ORIGIN`).
    const handleRemoteSectionsChange = (
      _events: Y.YEvent<Y.AbstractType<unknown>>[],
      transaction: Y.Transaction,
    ) => {
      if (transaction.origin === connection.userId) return;
      resyncZustandFromDoc();
    };

    connection.provider.on("sync", handleSync);
    sectionsMap.observeDeep(handleRemoteSectionsChange);
    const unsubscribeReset = onFormYjsReset(() => setConnectionGeneration((generation) => generation + 1));
    const unsubscribeCanEdit = onFormYjsCanEdit((canEditStructure) =>
      useFormBuilderStore.setState((state) => ({ ...state, ui: { ...state.ui, canEditStructure } })),
    );

    // `connectFormYjs` devolve a mesma conexão quando o formId é o da ativa (voltar ao mesmo form, double-invoke
    // do StrictMode). Ela pode já estar `synced`, e o `"sync"` do y-websocket só dispara quando o valor muda,
    // então o listener acima nunca seria chamado e o mount ficaria com o `sections` do REST — que em
    // `type:"event"` é só o seed; o scoring por seção/questão vive no Y.Doc.
    if (connection.provider.synced) {
      handleSync(true);
    }

    return () => {
      unsubscribeReset();
      unsubscribeCanEdit();
      connection.provider.off("sync", handleSync);
      sectionsMap.unobserveDeep(handleRemoteSectionsChange);
      disconnectFormYjs();
      setProvider(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formId, formType, user?.id, connectionGeneration]);

  const { entriesByObject, activeActors, remoteDragging, setFocusedItem, releaseFocusedItem, setDraggingState } =
    useFormBuilderAwareness(provider);

  return (
    <FormBuilderYjsContext.Provider
      value={{
        provider,
        isCollaborative: formType === "event",
        entriesByObject,
        activeActors,
        remoteDragging,
        setFocusedItem,
        releaseFocusedItem,
        setDraggingState,
      }}
    >
      {children}
    </FormBuilderYjsContext.Provider>
  );
};

export default FormBuilderYjsProvider;
