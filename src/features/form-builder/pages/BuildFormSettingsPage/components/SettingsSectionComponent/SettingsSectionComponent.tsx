import React from "react";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";
import { SettingsSectionComponentProps } from "./types";

const SettingsSectionComponent: React.FC<SettingsSectionComponentProps> = ({
  section,
  headerRight,
  wrapperVariant = "outlined",
  presenceEntries = [],
  onFocusSection,
  onBlurSection,
  children,
}) => {
  return (
    // onFocus/onBlur na div externa: eventos sintéticos do React fazem
    // bubble de foco a partir de qualquer input interno (diferente do DOM
    // nativo) — não precisa de handler por campo.
    <div onFocus={onFocusSection} onBlur={onBlurSection}>
      <CustomWrapper variant={wrapperVariant} padding="24px">
        {presenceEntries.length > 0 && (
          <ObjectPresenceBadge
            entries={presenceEntries}
            labelRenderer={(entry) => `${entry.actor.name} está em ${section.title}`}
          />
        )}
        <ContentSection
          title={section.title}
          description={section.description}
          groupIcon={section.icon}
          groupIconSize={20}
          groupIconColor={"#111827"}
          hasDivider
          headerSmallContent={headerRight}
        >
          <div>{children}</div>
        </ContentSection>
      </CustomWrapper>
    </div>
  );
};

export default SettingsSectionComponent;
