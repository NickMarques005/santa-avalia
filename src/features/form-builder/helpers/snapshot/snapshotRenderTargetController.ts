// Ponte imperativa entre `captureFormSnapshot.helper.ts` (função pura, sem
// acesso a hooks/contexto) e `FormSnapshotRenderTarget` (componente React
// montado uma única vez em `FormBuilderWorkspaceLayout`). Só existe um
// render target por vez (um form builder aberto por aba), por isso um
// singleton de módulo é suficiente — nada de Context aqui.

type Activator = () => Promise<HTMLElement | null>;
type Deactivator = () => void;

let activate: Activator | null = null;
let deactivate: Deactivator | null = null;

/**
 * Chamado pelo `FormSnapshotRenderTarget` ao montar. Retorna a função de
 * cleanup (chamar no unmount) — evita que um target desmontado continue
 * registrado como o alvo ativo.
 */
export function registerSnapshotRenderTarget(
  activator: Activator,
  deactivator: Deactivator,
): () => void {
  activate = activator;
  deactivate = deactivator;

  return () => {
    if (activate === activator) activate = null;
    if (deactivate === deactivator) deactivate = null;
  };
}

/**
 * Popula o render target com o estado ATUAL do form builder (lido na hora,
 * direto do store) e resolve com o nó DOM já pintado, pronto pra
 * `html2canvas`. Resolve `null` se nenhum `FormSnapshotRenderTarget` está
 * montado (ex.: captura disparada fora do form builder).
 */
export async function activateSnapshotRenderTarget(): Promise<HTMLElement | null> {
  if (!activate) return null;
  return activate();
}

/**
 * Desmonta a árvore pesada do preview do render target. Sempre chamar
 * depois de capturar (em `finally`), pra não manter o `FormResponseRenderer`
 * renderizado fora da captura.
 */
export function deactivateSnapshotRenderTarget(): void {
  deactivate?.();
}
