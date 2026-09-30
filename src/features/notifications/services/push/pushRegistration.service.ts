import { deletePushToken } from "@/resources/firebase/services/FirebaseMessagingService";
import {
  clearStoredPushRegistration,
  readStoredPushRegistration,
} from "../../helpers/pushRegistrationStorage.helpers";
import { unregisterPushDeviceApi } from "./pushDevice.api";

/**
 * Remove o registro deste navegador (back + token no FCM + estado local). Best-effort:
 * nunca lança — quem chama (sign-out, desativar push) não deve travar por falha de rede.
 *
 * Fora do React de propósito: o `SignOutProvider` fica ACIMA do `AppProviderGroup` na árvore
 * de providers e não enxerga o `PushContext`.
 */
export const unregisterStoredPushDevice = async (): Promise<void> => {
  const stored = readStoredPushRegistration();

  if (stored?.token) {
    try {
      await unregisterPushDeviceApi(stored.token);
    } catch (error) {
      console.error("Falha ao remover o dispositivo de push no servidor:", error);
    }
  }

  try {
    await deletePushToken();
  } catch (error) {
    console.error("Falha ao invalidar o token FCM:", error);
  }

  clearStoredPushRegistration();
};
