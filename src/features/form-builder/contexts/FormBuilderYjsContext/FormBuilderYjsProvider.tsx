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
 * Dono do ciclo de vida da conexão Yjs do Form Builder — conecta quando um
 * form `type: "event"` termina de carregar, desconecta ao trocar de form ou
 * desmontar. Também é quem faz a ponte Y.Doc → Zustand: na primeira
 * sincronização com o servidor, decide entre hidratar o Y.Doc a partir do
 * snapshot que acabou de carregar (form recém-criado, doc do servidor ainda
 * vazio) ou puxar a estrutura do Y.Doc pro Zustand (doc já existente,
 * fonte de verdade passa a ser ele); depois disso, qualquer mudança
 * estrutural remota — de outro colaborador OU de um undo/redo local via
 * Y.UndoManager (ver `slices/history.slice.ts`) — reflete no Zustand via
 * `sectionsMap.observeDeep`.
 *
 * A direção contrária (Zustand → Y.Doc) é responsabilidade de
 * `middlewares/yjsSync.middleware.ts`, chamado a partir das próprias
 * actions de seção/conteúdo — este provider não participa dela.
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

    // Toda transação LOCAL (`syncFormToYDoc`/`withYjsTransaction` em
    // `yjsSync.middleware.ts`) já usa `connection.userId` como origin, e o
    // Zustand já foi atualizado de forma síncrona pela própria action ANTES
    // dessa transação existir — reprocessar o eco dela aqui é redundante e
    // reentrante (Yjs dispara `observeDeep` de forma síncrona, ainda dentro
    // do `doc.transact()` da action que a gerou), o que pode fazer uma
    // action em andamento (ex.: `updateSection`, que lê `get()` antes do
    // `set()`) escrever por cima do que esse eco acabou de aplicar. Só
    // reprocessar origins de fato externas: outro colaborador, ou o job de
    // resolve de imagem do backend (`IMAGE_RESOLVE_ORIGIN`).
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

    // `connectFormYjs` devolve a MESMA conexão (sem reconectar) quando o
    // formId bate com a já ativa (ex.: navegar pra fora do builder e voltar
    // pro mesmo form sem passar por um formId diferente no meio, ou o
    // double-invoke do StrictMode) — nesse caso o provider já pode estar
    // `synced` de uma sincronização anterior, e o evento `"sync"` do
    // y-websocket só dispara quando o booleano *muda* de valor (ver
    // `WebsocketProvider`), então o listener acima registrado agora nunca
    // seria chamado e este mount ficaria com o `sections` do snapshot REST
    // (que pra `type:"event"` é só o seed inicial, não a estrutura viva —
    // scoring por seção/questão só vive no Y.Doc, ver `yjsSync.middleware.ts`).
    // Sem isto, era exatamente esse o cenário que fazia pesos/rubricas
    // "sumirem" ao navegar pro builder e reaparecerem só com F5 (que sempre
    // recria a conexão do zero, sempre `unsynced` no mount).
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

  const { entriesByObject, activeActors, remoteDragging, setFocusedItem, setDraggingState } =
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
        setDraggingState,
      }}
    >
      {children}
    </FormBuilderYjsContext.Provider>
  );
};

export default FormBuilderYjsProvider;
