import React from "react";
import { LuLayoutList, LuListChecks, LuStar } from "react-icons/lu";
import { TbSection } from "react-icons/tb";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ControlTooltipWrapper from "@/shared/mui/components/tooltip/ControlTooltipWrapper";
import { getThemeColor } from "@form-builder-feature/constants/form.theme.map.colors";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";
import { FormSectionSummary } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import {
  getFormFieldSummaryIcon,
  getFormFieldSummaryLabel,
} from "./getFormFieldSummaryIcon.helper";
import styles from "./FormStructureSection.module.scss";
import { MdStar } from "react-icons/md";

interface FormStructureSectionProps {
  sectionsCount: number;
  fieldCount: number;
  sections?: FormSectionSummary[];
  themeColor?: FormThemeColor;
}

const FormStructureSection: React.FC<FormStructureSectionProps> = ({
  sectionsCount,
  fieldCount,
  sections = [],
  themeColor,
}) => {
  const resolvedColor = themeColor ? getThemeColor(themeColor) : "#94a3b8";

  return (
    <ContentSection
      title="Estrutura do formulário"
      groupIcon={LuLayoutList}
      headerSmallContent={
        <span className={styles.count}>
          {sectionsCount} seções · {fieldCount} campos
        </span>
      }
    >
      {sections.length === 0 ? (
        <EmptyStateFallback
          icon={<TbSection />}
          title="Nenhum detalhe de seção disponível"
        />
      ) : (
        <div
          className={styles.list}
          style={{ "--theme-color": resolvedColor } as React.CSSProperties}
        >
          {sections.map((section) => {
            const sectionHasScoring = !!section.fields?.some(
              (field) => field.hasScoring,
            );

            return (
              <div key={section.id} className={styles.card}>
                <div className={styles.cardHeader}>
                  <div className={styles.headerLeft}>
                    <div className={styles.iconWrap}>
                      <TbSection />
                    </div>
                    <div className={styles.cardHeaderInfo}>
                      <span className={styles.name}>{section.title}</span>
                      {section.fieldCount > 0 ? (
                        <span className={styles.fieldCountBadge}>
                          <LuListChecks size={12} />
                          {section.fieldCount}{" "}
                          {section.fieldCount === 1 ? "campo" : "campos"}
                        </span>
                      ) : (
                        <span className={styles.emptyBadge}>Seção vazia</span>
                      )}
                    </div>
                  </div>

                  {sectionHasScoring && (
                    <div className={styles.headerRight}>
                      <ControlTooltipWrapper title="Seção com pontuação">
                        <span className={styles.scoringSectionBadge}>
                          <LuStar size={16} />
                        </span>
                      </ControlTooltipWrapper>
                    </div>
                  )}
                </div>

                {!!section.fields?.length && (
                  <div className={styles.fieldChips}>
                    {section.fields.map((field) => {
                      const FieldIcon = getFormFieldSummaryIcon(field);
                      return (
                        <ControlTooltipWrapper
                          key={field.id}
                          title={getFormFieldSummaryLabel(field)}
                        >
                          <span className={styles.fieldChip}>
                            <FieldIcon size={16} />
                            {field.isRequired && (
                              <span
                                className={styles.requiredDot}
                                aria-hidden="true"
                              />
                            )}
                            {field.hasScoring && (
                              <span
                                className={styles.scoringBadge}
                                aria-hidden="true"
                              >
                                <MdStar size={13} />
                              </span>
                            )}
                          </span>
                        </ControlTooltipWrapper>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </ContentSection>
  );
};

export default FormStructureSection;
