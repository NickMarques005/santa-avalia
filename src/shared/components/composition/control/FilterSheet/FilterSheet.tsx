import React, { useId } from "react";
import { LuFilter } from "react-icons/lu";
import DefaultBottomSheet from "@/shared/components/overlay/bottom-sheet/DefaultBottomSheet";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import clsx from "clsx";
import Button from "@/shared/components/controls/toggle/button/Button";
import styles from "./FilterSheet.module.scss";

interface FilterSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  // o que está sendo filtrado (ex: "Projetos") — pill no cabeçalho (bottom sheet) / subtítulo (painel)
  subject?: string;
  onReset: () => void;
  // sem filtro ativo não há o que limpar
  resetDisabled?: boolean;
  // cor do botão "Concluir" e das opções selecionadas: primary (vermelho, padrão) ou admin (azul)
  scheme?: "primary" | "admin";
  children: React.ReactNode;
}

// Seções de filtro/ordenação. Os filtros se aplicam na hora (sem "Aplicar"): quem usa só liga o onChange de cada
// FilterSheetSelect ao estado real. Até isMobileLarge abre como bottom sheet; acima, como FloatingPanel centralizado
// (um sheet ocupando a largura de uma tela grande fica estranho). Mesmo conteúdo e mesmas ações nos dois.
const FilterSheet: React.FC<FilterSheetProps> = ({
  open,
  onClose,
  title = "Filtros",
  subject,
  onReset,
  resetDisabled = false,
  scheme = "primary",
  children,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const titleId = useId();

  const sections = <div className={clsx(styles.sections, scheme === "admin" && styles.schemeAdmin)}>{children}</div>;
  const resetButton = (
    <Button variant="ghost" scheme="neutral" onClick={onReset} disabled={resetDisabled}>
      Limpar
    </Button>
  );
  const doneButton = (
    <Button scheme={scheme} onClick={onClose}>
      Concluir
    </Button>
  );

  if (!isMobileLargeDown) {
    return (
      <BaseFloatingPanel isOpen={open} onClose={onClose} size="xs" maxHeight="85vh" overflow="hidden" ariaLabelledBy={titleId}>
        <FloatingPanelHeader title={title} titleId={titleId} subtitle={subject} icon={LuFilter} onClose={onClose} />
        <FloatingPanelContent>{sections}</FloatingPanelContent>
        <FloatingPanelFooter alignment="between">
          {resetButton}
          {doneButton}
        </FloatingPanelFooter>
      </BaseFloatingPanel>
    );
  }

  return (
    <DefaultBottomSheet
      open={open}
      onClose={onClose}
      title={title}
      titleIcon={LuFilter}
      headerExtra={subject && <span className={styles.subject}>{subject}</span>}
      ariaLabel={title}
      footer={
        <div className={styles.footer}>
          {resetButton}
          {doneButton}
        </div>
      }
    >
      {sections}
    </DefaultBottomSheet>
  );
};

export default FilterSheet;
