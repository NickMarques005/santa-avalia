import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./GeneralFormsPage.module.scss";
import { mockMyForms } from "@/shared/mocks/myFormsMockData";
import FormsStatCard from "@/features/desktop/subfeatures/workspace/forms/pages/GeneralFormsPage/components/FormsStatCard";
import RecentFormCard from "@/features/desktop/subfeatures/workspace/forms/pages/GeneralFormsPage/components/RecentFormCard";
import { RiFileList3Fill } from "react-icons/ri";
import { MdEditSquare } from "react-icons/md";
import { FaRegFolderOpen } from "react-icons/fa6";
import { BsClipboard2CheckFill } from "react-icons/bs";

const GeneralFormsPage: React.FC = () => {
  const navigate = useNavigate();

  const totalPublished = 420;
  const totalEdited = 19;
  const projectFormsFinished = 8;
  const templatesUsed = 12;

  const recent = mockMyForms?.slice(0, 6) ?? [];

  const openForm = (id: string) => {
    navigate(`/app/desktop/biblioteca/formulários/proprio/${id}`);
  };

  return (
    <div className={styles.generalFormsView}>
      <div className={styles.dashboardGrid}>
        <FormsStatCard
          title="Formulários publicados"
          subtitle="Ativos"
          value={totalPublished}
          comment="Não precisam de atenção"
          icon={BsClipboard2CheckFill}
          onClick={() => console.log("abrir dashboard")}
          onViewMore={() => console.log("ver mais")}
        />
        <FormsStatCard
          title="Editados (30d)"
          subtitle="Último mês"
          value={totalEdited}
          comment="Mudanças recentes"
          icon={MdEditSquare}
          onClick={() => console.log("abrir editados")}
          onViewMore={() => console.log("ver mais editados")}
        />
        <FormsStatCard
          title="Projetos finalizados"
          subtitle="Concluídos"
          value={projectFormsFinished}
          comment="Projetos com formulários finalizados"
          icon={FaRegFolderOpen}
          onClick={() => console.log("abrir projetos finalizados")}
          onViewMore={() => console.log("ver mais projetos")}
        />
        <FormsStatCard
          title="Templates aplicados"
          subtitle="Uso de modelos"
          value={templatesUsed}
          comment="Templates usados em formulários"
          icon={RiFileList3Fill}
          onClick={() => console.log("abrir templates usados")}
          onViewMore={() => console.log("ver mais templates")}
        />
      </div>

      <div className={styles.recentSection}>
        <div className={styles.recentHeader}>
          <h3 className={styles.recentTitle}>Últimos formulários utilizados</h3>
          <button
            className={styles.viewAllBtn}
            onClick={() => navigate("proprio")}
          >
            Ver todos
          </button>
        </div>

        <div className={styles.recentList}>
          {recent.length === 0 ? (
            <div className={styles.emptyRecent}>
              Nenhum formulário usado recentemente.
            </div>
          ) : (
            recent.map((f) => (
              <RecentFormCard
                key={f.id}
                id={f.id}
                title={f.title}
                description={f.description}
                type={f.type}
                status={f.status}
                updatedAt={f.updatedAt}
                lastEditorName={f.updatedBy?.name ?? undefined}
                responsesCount={Math.floor(Math.random() * 50)}
                onOpen={openForm}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default GeneralFormsPage;
