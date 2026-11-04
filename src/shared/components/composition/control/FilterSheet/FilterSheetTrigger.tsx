import React from "react";
import { LuSlidersHorizontal } from "react-icons/lu";
import clsx from "clsx";
import Button from "@/shared/components/controls/toggle/button/Button";
import styles from "./FilterSheet.module.scss";

interface FilterSheetTriggerProps {
  onOpen: () => void;
  // filtros ativos dentro do sheet — aparece como selo no botão
  activeCount?: number;
  // cor do selo de filtros ativos: primary (escuro, padrão) ou admin (azul)
  scheme?: "primary" | "admin";
}

const FilterSheetTrigger: React.FC<FilterSheetTriggerProps> = ({ onOpen, activeCount = 0, scheme = "primary" }) => (
  <Button
    variant="outline"
    scheme="neutral"
    leftIcon={LuSlidersHorizontal}
    onClick={onOpen}
    aria-label={activeCount ? `Filtros (${activeCount} ativos)` : "Filtros"}
  >
    Filtros
    {activeCount > 0 && <span className={clsx(styles.badge, scheme === "admin" && styles.badgeAdmin)}>{activeCount}</span>}
  </Button>
);

export default FilterSheetTrigger;
