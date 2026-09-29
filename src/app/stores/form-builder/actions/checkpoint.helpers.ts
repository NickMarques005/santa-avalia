import type { FormBuilderStore } from "../types";
import { captureFormSnapshotBlob } from "@/features/form-builder/helpers/captureFormSnapshot.helper";
import { uploadImageApi } from "@/resources/api/services/storage/images/uploadImage.api";

/**
 * Captura o thumbnail (html2canvas), sobe pro Cloudinary, grava no store
 * (`setFormSnapshot`) e força um `saveChanges` imediato (não o autosave
 * debounced) pra já voltar com o `formSnapshot` CONFIRMADO (permanente, não
 * mais `temp/...`) — necessário pra quem chama poder reaproveitar esse id
 * permanente numa versão (`captureVersionSnapshot`, `versioning.actions.ts`)
 * sem correr risco de mover o mesmo temp/ duas vezes.
 *
 * Se o `contentHash` da captura nova bate com o do `formSnapshot` já
 * confirmado, a imagem é pixel-idêntica à atual (mudança do form ficou fora
 * do recorte visível do thumbnail) — pula upload/PATCH inteiramente e
 * devolve o snapshot atual como está, evitando subir um asset redundante a
 * cada checkpoint.
 *
 * Best-effort: nunca lança — captura de screenshot é sempre um efeito
 * colateral (checkpoint automático, publish, bootstrap inicial), nunca deve
 * quebrar o fluxo que a disparou.
 */
export async function captureAndConfirmScreenshot(
  get: () => FormBuilderStore,
): Promise<{ url: string; imageId: string | null; contentHash?: string | null } | null> {
  try {
    const captured = await captureFormSnapshotBlob();
    if (!captured) return null;

    const currentSnapshot = get().formData?.formSnapshot;
    if (currentSnapshot?.imageId && currentSnapshot.contentHash === captured.contentHash) {
      return currentSnapshot;
    }

    const file = new File([captured.blob], "form-snapshot.jpg", { type: "image/jpeg" });
    const uploaded = await uploadImageApi(file, "form-screenshot");

    get().setFormSnapshot({ url: uploaded.url, imageId: uploaded.imageId, contentHash: captured.contentHash });
    await get().saveChanges();

    return get().formData?.formSnapshot ?? null;
  } catch (error) {
    console.warn("[checkpoint] Falha ao capturar/confirmar screenshot:", error);
    return null;
  }
}
