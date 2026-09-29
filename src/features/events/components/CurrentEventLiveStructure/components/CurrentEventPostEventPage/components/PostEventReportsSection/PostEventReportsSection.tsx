import React, { useState } from "react";
import clsx from "clsx";
import styles from "./PostEventReportsSection.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import Button from "@/shared/components/controls/toggle/button/Button";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import {
  REPORT_TYPE_DESCRIPTIONS,
  REPORT_TYPE_FILLED_ICON,
} from "@/features/reports/constants/reportTypeVisuals";
import GenerateReportFloatingPanel from "@/features/reports/components/GenerateReportFloatingPanel";
import type { ReportType } from "@/features/reports/types/report.types";
import { LuArrowRight, LuFilePlus } from "react-icons/lu";
import { FaRegFileLines } from "react-icons/fa6";
import type { EventLiveData } from "@/features/events/types/event.live.types";

interface PostEventReportsSectionProps {
  event: EventLiveData;
  // Geração restrita do avaliador (RDN Relatórios §5.1): só `evaluation`,
  // efêmera, sem biblioteca — então some o atalho "Ver relatórios salvos" e
  // os demais tipos.
  restricted?: boolean;
}

const REPORT_TYPES: ReportType[] = [
  "evaluation",
  "project",
  "event",
  "comparative",
];

const PostEventReportsSection: React.FC<PostEventReportsSectionProps> = ({
  event,
  restricted = false,
}) => {
  const { navigateTo } = useNavigationHelper();
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  // Atalho de tipo abre o painel já com o tipo pré-selecionado; o botão
  // "Gerar relatório" abre sem pré-seleção.
  const [initialType, setInitialType] = useState<ReportType | undefined>(undefined);

  const visibleTypes = restricted ? REPORT_TYPES.filter((type) => type === "evaluation") : REPORT_TYPES;

  const handleViewSavedReports = () =>
    navigateTo(CompleteDesktopPaths.LIBRARY_REPORTS);

  const openPanel = (type?: ReportType) => {
    setInitialType(type);
    setIsPanelOpen(true);
  };

  return (
    <>
      <PageSectionCard
        title="Relatórios do evento"
        description="Gere e acesse os relatórios completos do evento em diferentes formatos e visões."
        icon={FaRegFileLines}
        headerRight={
          <div className={styles.headerActions}>
            <Button
              scheme="primary"
              variant="filled"
              leftIcon={LuFilePlus}
              onClick={() => openPanel()}
            >
              Gerar relatório
            </Button>
            {!restricted && (
              <Button
                scheme="neutral"
                variant="ghost"
                onClick={handleViewSavedReports}
              >
                Ver relatórios salvos
              </Button>
            )}
          </div>
        }
        hasDivider={false}
        variant="plain"
      >
        <div className={clsx(styles.typeGrid, restricted && styles.typeGridRestricted)}>
          {visibleTypes.map((type) => {
            const cfg = TYPE_CONFIG[type];
            const Icon = REPORT_TYPE_FILLED_ICON[type];
            return (
              <button
                key={type}
                type="button"
                className={styles.typeCard}
                style={{ "--accent": cfg.accent } as React.CSSProperties}
                onClick={() => openPanel(type)}
              >
                <div className={styles.typeIconWrap}>
                  <Icon size={19} color="#fff" />
                </div>

                <div className={styles.typeBody}>
                  <span className={styles.typeLabel}>{cfg.label}</span>
                  <span className={styles.typeDescription}>
                    {REPORT_TYPE_DESCRIPTIONS[type]}
                  </span>
                  <TextBadge text={cfg.sublabel} className={styles.typeChip} />
                </div>

                <span className={styles.typeArrowBadge}>
                  <LuArrowRight
                    size={14}
                    className={styles.typeArrow}
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </div>
      </PageSectionCard>

      <GenerateReportFloatingPanel
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        eventId={event.id}
        eventName={event.name}
        eventStatus={event.status}
        initialType={initialType}
        restricted={restricted}
        defaultAppearance={event.settings?.reports?.appearance}
      />
    </>
  );
};

export default PostEventReportsSection;
