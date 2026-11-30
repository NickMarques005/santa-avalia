import React, { useEffect, useState } from "react";
import { LuRefreshCw } from "react-icons/lu";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import Button from "@/shared/components/controls/toggle/button/Button";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import { useFormBuilderChanges } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { usePresentationFormUsage } from "@/features/presentations/services/presentation.api";
import PresentationFormSyncFloatingPanel from "./PresentationFormSyncFloatingPanel";
import styles from "./PresentationFormSyncBanner.module.scss";

const plural = (n: number) => `${n} ${n === 1 ? "apresentação" : "apresentações"}`;

// Form da biblioteca com cópias em apresentações que ficaram para trás desta versão: avisa e leva ao painel de atualizar.
const PresentationFormSyncBanner: React.FC = () => {
  const formId = useFormBuilderStore((s) => s.formData?.id);
  const formType = useFormBuilderStore((s) => s.formData?.type);
  const { lastSavedAt } = useFormBuilderChanges();
  const usageQuery = usePresentationFormUsage(formId, formType === "single");
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // Cada gravação pode deixar cópias desatualizadas: relê o uso depois que o autosave sossega.
  const settledSave = useDebouncedValue(lastSavedAt, 3000);
  const { refetch } = usageQuery;
  useEffect(() => {
    if (settledSave) void refetch();
  }, [settledSave, refetch]);

  const outdated = (usageQuery.data?.data ?? []).filter((p) => p.outdated);
  if (outdated.length === 0) return null;
  const syncable = outdated.filter((p) => p.canSync).length;

  return (
    <>
      <AlertMessage
        dismissible={false}
        variant="warning"
        icon={LuRefreshCw}
        compact
        className={styles.banner}
        title={`Desatualizado em ${plural(outdated.length)}`}
        description={
          <div className={styles.content}>
            <span>
              {outdated.length === 1 ? "Ela usa" : "Elas usam"} uma cópia deste formulário feita antes das últimas mudanças.{" "}
              {syncable
                ? "Atualize as que estão em rascunho para usar esta versão."
                : "Só dá para atualizar apresentações em rascunho que você gerencia."}
            </span>
            <Button variant="filled" scheme="primary" size="sm" leftIcon={LuRefreshCw} onClick={() => setIsPanelOpen(true)}>
              Atualizar
            </Button>
          </div>
        }
      />
      <PresentationFormSyncFloatingPanel
        isOpen={isPanelOpen}
        presentations={outdated}
        onClose={() => setIsPanelOpen(false)}
      />
    </>
  );
};

export default PresentationFormSyncBanner;
