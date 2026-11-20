import type { FormBuilderStore } from "../types";
import { captureFormSnapshotBlob } from "@/features/form-builder/helpers/captureFormSnapshot.helper";
import { uploadImageApi } from "@/resources/api/services/storage/images/uploadImage.api";

type ConfirmedSnapshot = { url: string; imageId: string | null; contentHash?: string | null; sourceHash?: string | null };

// Só existe um alvo de captura: capturas simultâneas (timer do screenshot,
// checkpoint, saída do builder) se atropelariam nele, então rodam em fila.
let captureQueue: Promise<unknown> = Promise.resolve();

/** Só o que aparece na imagem — settings/scoring não mudam o thumbnail. */
export function buildScreenshotSignature(store: FormBuilderStore): string {
  return JSON.stringify({
    title: store.formData?.title,
    header: store.formData?.header,
    sections: store.sections.sections,
    theme: store.theme,
  });
}

async function hashText(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Resolve quando a captura em andamento (se houver) terminar. */
export function waitForScreenshotQueue(): Promise<unknown> {
  return captureQueue.catch(() => {});
}

/**
 * Confere e, se preciso, refaz o thumbnail do form.
 *
 * Regra única: o `formSnapshot` guarda o `sourceHash` (hash do título/header/seções/tema que ele desenha).
 * Bateu com o form atual → nada a fazer, nem captura. Não bateu (edição, aba fechada antes da captura, outro
 * colaborador, form antigo sem o campo) → captura; se os pixels saírem iguais aos da imagem atual (mudança fora
 * do recorte), não sobe nada e só atualiza o `sourceHash`, que vai junto no próximo save.
 *
 * Captura nova: sobe a imagem e força um `saveChanges` pra voltar com o `formSnapshot` CONFIRMADO (id
 * permanente, não `temp/`), que `captureVersionSnapshot` reaproveita na versão.
 *
 * Trocou de form no meio → descarta. Best-effort: nunca lança.
 */
export function captureAndConfirmScreenshot(
  get: () => FormBuilderStore,
): Promise<ConfirmedSnapshot | null> {
  const run = captureQueue.then(() => captureNow(get));
  captureQueue = run;
  return run;
}

async function captureNow(get: () => FormBuilderStore): Promise<ConfirmedSnapshot | null> {
  const formId = get().formData?.id;
  if (!formId) return null;
  // Sem permissão de editar (cópia de apresentação, membro sem canManageResources): a imagem nunca seria gravada.
  if (!get().ui.canEditStructure) return get().formData?.formSnapshot ?? null;
  // Form sem conteúdo ("Comece criando o seu formulário"): a captura sairia em branco.
  if (get().sections.sections.length === 0) return get().formData?.formSnapshot ?? null;

  try {
    // Assinatura lida junto da captura (o alvo lê o store no mesmo instante).
    const sourceHash = await hashText(buildScreenshotSignature(get()));
    const existing = get().formData?.formSnapshot;
    if (existing?.imageId && existing.sourceHash === sourceHash) return existing;

    const captured = await captureFormSnapshotBlob();
    if (!captured || get().formData?.id !== formId) return null;
    // Banner/imagem do header não carregou: mantém a imagem atual e tenta de novo depois. Sem imagem nenhuma,
    // sobe essa mesmo, mas sem `sourceHash` — a próxima edição/abertura refaz.
    if (!captured.imagesComplete && existing?.imageId) return null;
    const confirmedSourceHash = captured.imagesComplete ? sourceHash : null;

    const currentSnapshot = get().formData?.formSnapshot;
    if (currentSnapshot?.imageId && currentSnapshot.contentHash === captured.contentHash) {
      if (currentSnapshot.sourceHash !== sourceHash) {
        get().setFormSnapshot({ ...currentSnapshot, sourceHash }, { silent: true });
      }
      return get().formData?.formSnapshot ?? null;
    }

    const file = new File([captured.blob], "form-snapshot.jpg", { type: "image/jpeg" });
    const uploaded = await uploadImageApi(file, "form-screenshot");
    if (get().formData?.id !== formId) return null;

    get().setFormSnapshot({
      url: uploaded.url,
      imageId: uploaded.imageId,
      contentHash: captured.contentHash,
      sourceHash: confirmedSourceHash,
    });
    await get().saveChanges();

    return get().formData?.formSnapshot ?? null;
  } catch (error) {
    console.warn("[checkpoint] Falha ao capturar/confirmar screenshot:", error);
    return null;
  }
}
