import { useCollaboration } from "@/shared/hooks/collaboration/useCollaboration";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";

// Settings/Scoring/Theme usam o MESMO presence genérico (Socket.io) que o
// resto do produto — nunca Yjs awareness, que é exclusivo da estrutura
// (seções/conteúdo). `type:"single"` nunca tem colaboração (currentForm
// sem `eventId` faz `useCollaboration` virar no-op automaticamente).
export type FormBuilderSettingsTargetType = "settings-section";

export function useFormBuilderSettingsCollaboration() {
  const { currentForm } = useCurrentBuildForm();
  const eventId =
    currentForm?.type === "event" ? (currentForm.eventId ?? null) : null;

  return useCollaboration<FormBuilderSettingsTargetType>(eventId, "form-settings");
}
