import React, { useMemo, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { BUILDER_SHORTCUTS_DATA } from "../../constants/builder-shortcut-data";
import ShortcutKeys from "../ShortcutKeys";
import styles from "./BuilderShortcutsTutorialBar.module.scss";

interface BuilderShortcutsTutorialBarProps {
  onExit: () => void;
}

// Barra fixa no rodapé: passa pelos atalhos um a um para o usuário testá-los no builder
const BuilderShortcutsTutorialBar: React.FC<
  BuilderShortcutsTutorialBarProps
> = ({ onExit }) => {
  const steps = useMemo(
    () =>
      BUILDER_SHORTCUTS_DATA.flatMap((group) =>
        group.shortcuts.map((shortcut) => ({
          ...shortcut,
          categoryLabel: group.categoryLabel,
        })),
      ),
    [],
  );
  const [index, setIndex] = useState(0);
  const step = steps[index];

  return (
    <div className={styles.bar} role="region" aria-label="Tutorial de atalhos">
      <IconToggleButton
        icon={LuChevronLeft}
        iconSize={20}
        ariaLabel="Atalho anterior"
        onClick={() => setIndex((i) => i - 1)}
        disabled={index === 0}
        variant="glass"
        radius="circle"
      />

      <div className={styles.content} aria-live="polite">
        <span className={styles.category}>
          {step.categoryLabel} · {index + 1}/{steps.length}
        </span>
        <span className={styles.actionLabel}>{step.actionLabel}</span>
      </div>

      <ShortcutKeys keys={step.keys} />

      <IconToggleButton
        icon={LuChevronRight}
        iconSize={20}
        ariaLabel="Próximo atalho"
        onClick={() => setIndex((i) => i + 1)}
        disabled={index === steps.length - 1}
        variant="glass"
        radius="circle"
      />

      <span className={styles.divider} />

      <IconToggleButton
        icon={LuX}
        iconSize={20}
        ariaLabel="Sair do tutorial de atalhos"
        onClick={onExit}
        variant="glass"
        radius="circle"
      />
    </div>
  );
};

export default BuilderShortcutsTutorialBar;
