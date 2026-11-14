import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";
import * as decoding from "lib0/decoding";
import { getSectionsYMap } from "./formYjsSchema";

/**
 * Conexão Yjs ativa do Form Builder — só existe para `formData.type ===
 * "event"` (RDN de colaboração §1: single form nunca usa Yjs). O builder só
 * edita um formulário por vez, então um único slot module-level (não um
 * Map por formId) é suficiente — mesmo padrão de `persistenceMetadata` em
 * `actions/persistence.actions.ts`.
 */
export interface FormYjsConnection {
  formId: string;
  userId: string;
  doc: Y.Doc;
  provider: WebsocketProvider;
  /** Época da instância do doc no servidor (recebida antes do sync) — ver `MESSAGE_DOC_EPOCH`. */
  epoch: string | null;
  undoManager: Y.UndoManager;
}

let activeConnection: FormYjsConnection | null = null;

/** Espelha `MESSAGE_DOC_EPOCH` do backend (`resources/yjs/formYjsDoc.ts`). */
const MESSAGE_DOC_EPOCH = 10;

const resetListeners = new Set<() => void>();
const canEditListeners = new Set<(canEdit: boolean) => void>();

/** O servidor diz, na conexão, se este usuário pode editar a estrutura (`canManageResources`) — sem isso, edições são descartadas lá. */
export function onFormYjsCanEdit(listener: (canEdit: boolean) => void): () => void {
  canEditListeners.add(listener);
  return () => canEditListeners.delete(listener);
}

/**
 * Avisado quando a conexão ativa foi descartada porque o servidor recriou o doc (época nova) — quem é dono do ciclo
 * de vida (`FormBuilderYjsProvider`) reconecta com um Y.Doc limpo.
 */
export function onFormYjsReset(listener: () => void): () => void {
  resetListeners.add(listener);
  return () => resetListeners.delete(listener);
}

/**
 * Deriva a URL do servidor y-websocket a partir do mesmo host da API REST
 * (`VITE_SERVER_URL`) — servidor Yjs roda no mesmo processo Node do backend
 * principal (RDN de colaboração §2, "single-server"). Path exato
 * (`/yjs/forms`) é uma proposta a confirmar com o backend — ver
 * `progress/RDN-3M-form-builder-backend-requests.md`.
 */
function resolveYjsWebsocketBaseUrl(): string {
  const serverUrl = import.meta.env.VITE_SERVER_URL as string;
  return serverUrl.replace(/^http/, "ws") + "/yjs/forms";
}

export function connectFormYjs(formId: string, userId: string): FormYjsConnection {
  if (activeConnection?.formId === formId) {
    return activeConnection;
  }
  if (activeConnection) {
    disconnectFormYjs();
  }

  const doc = new Y.Doc();
  const sectionsMap = getSectionsYMap(doc);

  const wsBaseUrl = resolveYjsWebsocketBaseUrl();
  const provider = new WebsocketProvider(wsBaseUrl, formId, doc, {
    connect: true,
  });

  // Cada hidratação do Mongo no servidor cria itens Yjs novos. Mesclar um Y.Doc local de outra instância (reconexão
  // após o servidor reciclar o doc) deixa as edições locais apontando para itens que o servidor não tem: elas ficam
  // pendentes lá e nunca são gravadas (era o "rascunho igual ao publicado" da revisão). Época mudou ⇒ Y.Doc novo.
  provider.messageHandlers[MESSAGE_DOC_EPOCH] = (_encoder, decoder) => {
    const epoch = decoding.readVarString(decoder);
    const canEdit = decoding.hasContent(decoder) ? decoding.readVarUint(decoder) === 1 : true;
    const connection = activeConnection;
    if (!connection || connection.provider !== provider) return;
    canEditListeners.forEach((listener) => listener(canEdit));
    if (connection.epoch === null || connection.epoch === epoch) {
      connection.epoch = epoch;
      return;
    }
    console.warn(`[FormYjs] Doc recriado no servidor — reconectando com estado limpo. room="${formId}"`);
    // Fora do handler: destruir o provider dentro do processamento da própria mensagem.
    setTimeout(() => {
      if (activeConnection !== connection) return;
      disconnectFormYjs();
      resetListeners.forEach((listener) => listener());
    });
  };

  // O Y.Doc ficava também no IndexedDB (y-indexeddb), que ressuscitava itens de sessões antigas — removido; apaga a
  // cópia que já existir no navegador.
  try {
    indexedDB.deleteDatabase(`form-builder-${formId}`);
  } catch {
    // sem IndexedDB (modo privado restrito etc.) — nada a limpar
  }

  console.log(`[FormYjs] Conectando: room="${formId}" em ${wsBaseUrl}/${formId}`);
  provider.on("status", ({ status }: { status: string }) => {
    console.log(`[FormYjs] status="${status}" room="${formId}"`);
  });
  provider.on("sync", (isSynced: boolean) => {
    console.log(`[FormYjs] sync=${isSynced} room="${formId}"`);
  });
  provider.on("connection-error", (event: unknown) => {
    console.error(`[FormYjs] connection-error room="${formId}"`, event);
  });
  provider.on("connection-close", (event: unknown) => {
    console.warn(`[FormYjs] connection-close room="${formId}"`, event);
  });

  // Undo/redo só das próprias ações (RDN Completo §5): trackedOrigins
  // filtra por userId (cada action do Zustand vira sua própria
  // doc.transact(fn, userId) — ver yjsSync.middleware.ts). captureTimeout=0
  // desliga o agrupamento automático de transações consecutivas com a mesma
  // origin que o Y.UndoManager faz por padrão (~500ms) — sem isso, dois
  // cliques rápidos em "adicionar pergunta" virariam um único passo de
  // undo, regredindo a UX que o HistorySlice atual já garante (uma action =
  // um passo).
  const undoManager = new Y.UndoManager(sectionsMap, {
    trackedOrigins: new Set([userId]),
    captureTimeout: 0,
  });

  activeConnection = { formId, userId, doc, provider, epoch: null, undoManager };
  return activeConnection;
}

export function disconnectFormYjs(): void {
  if (!activeConnection) return;
  activeConnection.undoManager.destroy();
  activeConnection.provider.destroy();
  activeConnection.doc.destroy();
  activeConnection = null;
}

export function getFormYjsConnection(): FormYjsConnection | null {
  return activeConnection;
}

export function isFormYjsActive(formId?: string): boolean {
  return !!activeConnection && (!formId || activeConnection.formId === formId);
}
