import React from "react";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import SettingsOptionRow from "../SettingsOptionRow";
import { SettingsSectionComponentProps } from "./types";

const SettingsSectionComponent: React.FC<SettingsSectionComponentProps> = ({
  section,
  themeColor,
}) => {
  return (
    <CustomWrapper variant="elevated" padding="24px">
      <ContentSection
        title={section.title}
        description={section.description}
        groupIcon={section.icon}
        groupIconSize={20}
        groupIconColor={"#111827"}
        hasDivider
      >
        <div>
          {section.options.map((option) => (
            <SettingsOptionRow
              key={option.id}
              option={option}
              themeColor={themeColor}
            />
          ))}
        </div>
      </ContentSection>
    </CustomWrapper>
  );
};

export default SettingsSectionComponent;
