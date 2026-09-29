import type { EditEventInfoFormValues } from "@/features/events/constants/editEventInfoSchema";
import type { UpdateEventInfoPayload } from "@/features/events/types/event.update.types";

// Monta o payload do PATCH /events/:id/info a partir do form atual comparado
// contra o snapshot inicial (mapEventToEditFormValues) — só inclui chaves que
// realmente mudaram, e resolve o rename de borda (locationName -> name) e o
// tri-state da imagem (mantida/trocada/removida).
export function mapEditEventInfoFormToPayload(
  values: EditEventInfoFormValues,
  initial: EditEventInfoFormValues,
): UpdateEventInfoPayload {
  const payload: UpdateEventInfoPayload = {};

  if (values.name !== initial.name) payload.name = values.name;

  if ((values.shortDescription ?? "") !== (initial.shortDescription ?? "")) {
    payload.shortDescription = values.shortDescription ?? "";
  }

  if ((values.description ?? "") !== (initial.description ?? "")) {
    payload.description = values.description ?? "";
  }

  const locationChanged =
    (values.locationName ?? "") !== (initial.locationName ?? "") ||
    (values.address ?? "") !== (initial.address ?? "") ||
    (values.latitude ?? null) !== (initial.latitude ?? null) ||
    (values.longitude ?? null) !== (initial.longitude ?? null);

  if (locationChanged) {
    payload.location = {
      ...(values.locationName ? { name: values.locationName } : {}),
      ...(values.address ? { address: values.address } : {}),
      ...(typeof values.latitude === "number" ? { latitude: values.latitude } : {}),
      ...(typeof values.longitude === "number" ? { longitude: values.longitude } : {}),
    };
  }

  // Imagem — tri-state: mantida (omite a chave), trocada ({url,imageId}) ou
  // removida explicitamente (null, limpa a referência no backend/Cloudinary).
  const hadInitialImage = Boolean(initial.imageUrl && initial.imageId);
  const hasCurrentImage = Boolean(values.imageUrl && values.imageId);
  const imageChanged =
    values.imageId !== initial.imageId || values.imageUrl !== initial.imageUrl;

  if (imageChanged) {
    if (hasCurrentImage) {
      payload.image = { url: values.imageUrl as string, imageId: values.imageId as string };
    } else if (hadInitialImage) {
      payload.image = null;
    }
  }

  // Período — envia o objeto inteiro se qualquer parte mudou (PATCH aceita parcial
  // mesmo assim, e diffar campo-a-campo dentro de slots não compensa a complexidade).
  if (JSON.stringify(values.period) !== JSON.stringify(initial.period)) {
    payload.period = values.period as UpdateEventInfoPayload["period"];
  }

  return payload;
}
