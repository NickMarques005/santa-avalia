import React, { useEffect, useState } from "react";
import { LuRefreshCw } from "react-icons/lu";
import { TbPresentation } from "react-icons/tb";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import Button from "@/shared/components/controls/toggle/button/Button";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useSyncPresentationForms } from "@/features/presentations/services/presentation.api";
import type { PresentationFormUsage } from "@/features/presentations/types/presentation.types";
import styles from "./PresentationFormSyncBanner.module.scss";

interface PresentationFormSyncFloatingPanelProps {
  isOpen: boolean;
  /** Apresentações com a cópia desatualizada. */
  presentations: PresentationFormUsage[];
  onClose: () => void;
}

const projectsLabel = (n: number) => `${n} ${n === 1 ? "projeto" : "projetos"}`;

// Por que não dá para marcar: só rascunho (ainda sem avaliações) e só quem gerencia a apresentação.
const lockedReason = (p: PresentationFormUsage) =>
  p.status === "in_progress" ? "Em andamento" : p.status === "finished" ? "Encerrada" : "Você não gerencia esta apresentação";

// Escolhe em quais apresentações a cópia passa para esta versão — vale para todos os projetos de cada uma.
const PresentationFormSyncFloatingPanel: React.FC<PresentationFormSyncFloatingPanelProps> = ({ isOpen, presentations, onClose }) => {
  const { success, error } = useRequestToast();
  const syncMutation = useSyncPresentationForms();
  const [selected, setSelected] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (isOpen) setSelected(new Set(presentations.filter((p) => p.canSync).map((p) => p.id)));
  }, [isOpen, presentations]);

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const submit = async () => {
    const targets = presentations.filter((p) => selected.has(p.id));
    const results = await Promise.allSettled(
      targets.map((p) => syncMutation.mutateAsync({ presentationId: p.id, formIds: [p.copyId] })),
    );
    const updated = results.filter((r) => r.status === "fulfilled" && (r.value.data?.updated.length ?? 0) > 0).length;
    const failed = targets.length - updated;
    if (updated) success(`A cópia foi atualizada em ${updated} ${updated === 1 ? "apresentação" : "apresentações"}.`, "Apresentações atualizadas");
    if (failed) error(`Não foi possível atualizar ${failed} de ${targets.length} apresentação(ões).`);
    if (!failed) onClose();
  };

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={onClose} size="sm" overflow="hidden">
      <FloatingPanelHeader
        title="Atualizar apresentações"
        icon={LuRefreshCw}
        subtitle="A cópia de cada apresentação marcada passa para esta versão, em todos os projetos dela. Os pesos são mantidos."
        onClose={onClose}
      />
      <FloatingPanelContent>
        <CustomWrapper padding="1rem" variant="outlined" fullHeight={false}>
          <div className={styles.list}>
            {presentations.map((p) => (
              <CheckboxRow
                key={p.id}
                id={`sync-presentation-${p.id}`}
                label={p.name}
                hint={p.canSync ? projectsLabel(p.projectCount) : `${lockedReason(p)} · ${projectsLabel(p.projectCount)}`}
                checked={selected.has(p.id)}
                disabled={!p.canSync}
                onChange={() => toggle(p.id)}
                avatarFallbackIcon={TbPresentation}
              />
            ))}
          </div>
        </CustomWrapper>
      </FloatingPanelContent>
      <FloatingPanelFooter>
        <Button type="button" scheme="neutral" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button leftIcon={LuRefreshCw} onClick={submit} loading={syncMutation.isPending} disabled={selected.size === 0}>
          Atualizar
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default PresentationFormSyncFloatingPanel;
