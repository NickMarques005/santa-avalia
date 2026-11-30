import React from "react";
import { LuChevronRight, LuSearchX } from "react-icons/lu";
import styles from "./SettingsSearchView.module.scss";
import { SettingsViewType } from "@/features/events/subfeatures/edit/types/settings.view.types";
import {
  SettingSearchGroup,
  useSettingsSearch,
} from "../../../hooks/useSettingsSearch";
import { SettingSearchEntry } from "../../../constants/settingsSearchRegistry";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";

interface SettingsSearchViewProps {
  query: string;
  onNavigate: (view: SettingsViewType) => void;
  allowedViews?: SettingsViewType[];
  allowedEntryIds?: string[];
}

const SettingsSearchView: React.FC<SettingsSearchViewProps> = ({
  query,
  onNavigate,
  allowedViews,
  allowedEntryIds,
}) => {
  const groups = useSettingsSearch(query, allowedViews, allowedEntryIds);

  if (!groups.length) {
    return (
      <EmptyStateFallback
        icon={<LuSearchX />}
        title="Nenhuma configuração encontrada"
        description={
          <>
            Tente buscar por <em>notificação</em>, <em>inscrição</em> ou{" "}
            <em>avaliação</em>.
          </>
        }
        size="small"
        variant="default"
      />
    );
  }

  return (
    <div className={styles.container}>
      {groups.map((group: SettingSearchGroup) => (
        <section key={group.section} className={styles.group}>
          <button
            type="button"
            className={styles.sectionHeader}
            onClick={() => onNavigate(group.view)}
            aria-label={`Ir para ${group.section}`}
          >
            <span className={styles.sectionLabel}>{group.section}</span>
            <LuChevronRight
              size={18}
              className={styles.sectionArrow}
              aria-hidden
            />
          </button>

          <div className={styles.entriesList}>
            {group.entries.map((entry: SettingSearchEntry) => {
              const Control = entry.component;
              return (
                <div key={entry.id} className={styles.entryWrapper}>
                  <Control />
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

export default SettingsSearchView;
