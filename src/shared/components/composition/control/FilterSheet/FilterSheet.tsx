import React from "react";
import { LuFilter } from "react-icons/lu";
import DefaultBottomSheet from "@/shared/components/overlay/bottom-sheet/DefaultBottomSheet";
import clsx from "clsx";
import Button from "@/shared/components/controls/toggle/button/Button";
import styles from "./FilterSheet.module.scss";

interface FilterSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  // o que está sendo filtrado (ex: "Projetos") — pill no canto do cabeçalho
  subject?: string;
  onReset: () => void;
  // sem filtro ativo não há o que limpar
  resetDisabled?: boolean;
  // cor do botão "Concluir" e das opções selecionadas: primary (vermelho, padrão) ou admin (azul)
  scheme?: "primary" | "admin";
  children: React.ReactNode;
}

// Bottom sheet com seções de filtro/ordenação para telas pequenas. Os filtros se aplicam na hora (sem "Aplicar"):
// quem usa só liga o onChange de cada FilterSheetSelect ao estado real.
const FilterSheet: React.FC<FilterSheetProps> = ({
  open,
  onClose,
  title = "Filtros",
  subject,
  onReset,
  resetDisabled = false,
  scheme = "primary",
  children,
}) => (
  <DefaultBottomSheet
    open={open}
    onClose={onClose}
    title={title}
    titleIcon={LuFilter}
    headerExtra={subject && <span className={styles.subject}>{subject}</span>}
    ariaLabel={title}
    footer={
      <div className={styles.footer}>
        <Button variant="ghost" scheme="neutral" onClick={onReset} disabled={resetDisabled}>
          Limpar
        </Button>
        <Button scheme={scheme} onClick={onClose}>
          Concluir
        </Button>
      </div>
    }
  >
    <div className={clsx(styles.sections, scheme === "admin" && styles.schemeAdmin)}>{children}</div>
  </DefaultBottomSheet>
);

export default FilterSheet;
