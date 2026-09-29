import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";
import { IndexeddbPersistence } from "y-indexeddb";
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
  indexeddb: IndexeddbPersistence;
  undoManager: Y.UndoManager;
}

let activeConnection: FormYjsConnection | null = null;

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
  const indexeddb = new IndexeddbPersistence(`form-builder-${formId}`, doc);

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

  activeConnection = { formId, userId, doc, provider, indexeddb, undoManager };
  return activeConnection;
}

export function disconnectFormYjs(): void {
  if (!activeConnection) return;
  activeConnection.undoManager.destroy();
  activeConnection.provider.destroy();
  activeConnection.indexeddb.destroy();
  activeConnection.doc.destroy();
  activeConnection = null;
}

export function getFormYjsConnection(): FormYjsConnection | null {
  return activeConnection;
}

export function isFormYjsActive(formId?: string): boolean {
  return !!activeConnection && (!formId || activeConnection.formId === formId);
}
