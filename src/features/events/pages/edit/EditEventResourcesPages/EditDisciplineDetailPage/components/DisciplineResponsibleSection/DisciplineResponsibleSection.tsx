import React from "react";
import { LuUserCheck, LuUserCog } from "react-icons/lu";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import CollapsibleActionGroup from "@/shared/components/composition/action-bar/CollapsibleActionGroup";
import { AcademicResponsible } from "@/features/disciplines/types/discipline.types";
import DisciplineResponsibleCard from "../DisciplineResponsibleCard";
import styles from "./DisciplineResponsibleSection.module.scss";
import { FaRegUser } from "react-icons/fa";

interface DisciplineResponsibleSectionProps {
  responsibles: AcademicResponsible[];
  onEditResponsibles?: () => void;
}

const DisciplineResponsibleSection: React.FC<
  DisciplineResponsibleSectionProps
> = ({ responsibles, onEditResponsibles }) => {
  return (
    <ContentSection
      title="Responsável acadêmico"
      groupIcon={LuUserCheck}
      headerSmallContent={
        <CollapsibleActionGroup
          actions={[
            {
              value: "editResponsibles",
              label: "Alterar Responsáveis",
              icon: LuUserCog,
              scheme: "primary",
              onClick: onEditResponsibles,
            },
          ]}
        />
      }
    >
      {responsibles.length === 0 ? (
        <EmptyStateFallback title="Não informado" icon={<FaRegUser />}/>
      ) : (
        <div className={styles.list}>
          {responsibles.map((responsible, index) => (
            <DisciplineResponsibleCard
              key={responsible.id ?? `${responsible.name}-${index}`}
              responsible={responsible}
            />
          ))}
        </div>
      )}
    </ContentSection>
  );
};

export default DisciplineResponsibleSection;
