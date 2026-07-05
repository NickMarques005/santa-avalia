import React from "react";
import clsx from "clsx";
import styles from "./EventPermissionPresetSelect.module.scss";
import { EventPermissionPresetSelectProps } from "./types";
import { FaLockOpen, FaLock, FaSliders } from "react-icons/fa6";
import { MdOutlineBalance } from "react-icons/md";
import { EventPermissionPreset } from "@/shared/types/features/event/event.permissions.types";

interface PresetDef {
  value: EventPermissionPreset;
  label: string;
  description: string;
  detail: string;
  icon: React.ReactNode;
  badge?: string;
}

const PRESETS: PresetDef[] = [
  {
    value: "default",
    label: "Padrão",
    description: "Configuração recomendada para a maioria dos eventos.",
    detail:
      "Avaliadores avaliam. Gerentes gerenciam membros e projetos. Administradores têm acesso completo.",
    icon: <MdOutlineBalance size={22} />,
    badge: "Recomendado",
  },
  {
    value: "open",
    label: "Aberto",
    description: "Mais flexibilidade para todos os participantes.",
    detail:
      "Avaliadores e gerentes compartilham permissões amplas. Ideal para eventos colaborativos.",
    icon: <FaLockOpen size={20} />,
  },
  {
    value: "strict",
    label: "Restrito",
    description: "Controle centralizado nos organizadores.",
    detail:
      "Somente organizadores e administradores têm acesso de edição. Ideal para eventos formais.",
    icon: <FaLock size={18} />,
  },
  {
    value: "custom",
    label: "Personalizado",
    description: "Defina permissões individualmente após criar o evento.",
    detail:
      "Nenhuma configuração padrão é aplicada. Configure cada papel manualmente nas configurações.",
    icon: <FaSliders size={20} />,
  },
];

const EventPermissionPresetSelect: React.FC<EventPermissionPresetSelectProps> = ({
  value,
  onChange,
  disabled = false,
}) => {
  return (
    <div
      className={clsx(styles.grid, disabled && styles.disabled)}
      role="radiogroup"
      aria-label="Preset de permissões"
    >
      {PRESETS.map((preset) => {
        const selected = value === preset.value;
        return (
          <button
            key={preset.value}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            className={clsx(styles.card, selected && styles.selected)}
            onClick={() => onChange?.(preset.value)}
          >
            <div className={styles.cardTop}>
              <div
                className={clsx(
                  styles.iconWrap,
                  selected && styles.iconWrapSelected,
                )}
              >
                {preset.icon}
              </div>
              <div className={styles.cardMeta}>
                <div className={styles.cardLabelRow}>
                  <span className={styles.cardLabel}>{preset.label}</span>
                  {preset.badge && (
                    <span className={styles.badge}>{preset.badge}</span>
                  )}
                </div>
                <span className={styles.cardDescription}>
                  {preset.description}
                </span>
              </div>
              <div
                className={clsx(styles.radio, selected && styles.radioSelected)}
              >
                {selected && <div className={styles.radioDot} />}
              </div>
            </div>
            <p className={styles.cardDetail}>{preset.detail}</p>
          </button>
        );
      })}
    </div>
  );
};

export default EventPermissionPresetSelect;
