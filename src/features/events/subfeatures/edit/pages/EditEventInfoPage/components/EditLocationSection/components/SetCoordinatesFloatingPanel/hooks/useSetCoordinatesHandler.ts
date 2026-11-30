import { useEventInfoUpdateService } from "@/features/events/hooks/useEventInfoUpdateService";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { LocationPickerValue } from "@/shared/components/media/map/LocationPicker";

interface UseSetCoordinatesHandlerArgs {
  eventId: string;
  value: LocationPickerValue | null;
  // endereço resolvido pelo mapa (reverse geocoding) — só presente quando o
  // switch "definir endereço pelo mapa" do LocationPicker está ligado.
  address?: string;
  onSaved: () => void;
}

// Atualização de lat/lng (e, opcionalmente, address vindo do mapa) — o PATCH
// parcial de location no backend preserva as chaves omitidas, então não
// precisa reenviar o resto da localização (name) só pra mexer no ponto/endereço.
export function useSetCoordinatesHandler({
  eventId,
  value,
  address,
  onSaved,
}: UseSetCoordinatesHandlerArgs) {
  const { updateInfo, isUpdating } = useEventInfoUpdateService({
    id: eventId,
  });
  const { error: toastError, success: toastSuccess } = useRequestToast();

  const handleSave = async () => {
    if (!value) return;

    try {
      await updateInfo({
        location: {
          latitude: value.lat,
          longitude: value.lng,
          ...(address ? { address } : {}),
        },
      });
      toastSuccess(
        address
          ? "Coordenadas e endereço do evento atualizados."
          : "Coordenadas do evento atualizadas.",
      );
      onSaved();
    } catch (err: unknown) {
      console.error("Erro ao atualizar coordenadas do evento:", err);
      const message =
        err instanceof DefaultRequestError
          ? (err.message ?? "Erro ao atualizar coordenadas do evento")
          : err instanceof Error
            ? err.message
            : "Erro desconhecido ao atualizar coordenadas";
      toastError(message);
    }
  };

  return { handleSave, isSaving: isUpdating };
}

export default useSetCoordinatesHandler;
