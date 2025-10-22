// src/features/desktop/sub-features/library/pages/FormsPage/layout.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./GeneralFormsLayout.module.scss";
import { mockMyForms } from "@/shared/mocks/myFormsMockData";
import StatCard from "../components/cards/StatCard";
import RecentFormCard from "../components/cards/RecentFormCard";

const GeneralFormsLayout: React.FC = () => {
  const navigate = useNavigate();

  // métricas — ideal viriam de hooks/queries reais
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
        <StatCard
          title="Formulários publicados"
          subtitle="Ativos"
          value={totalPublished}
          comment="Não precisam de atenção"
          icon="LuClipboardCheck"
          accent="redDeep"
          onClick={() => console.log("abrir dashboard")}
          onViewMore={() => console.log("ver mais")}
        />
        <StatCard
          title="Editados (30d)"
          subtitle="Último mês"
          value={totalEdited}
          comment="Mudanças recentes"
          icon="MdEditSquare"
          accent="redMid"
          onClick={() => console.log("abrir editados")}
          onViewMore={() => console.log("ver mais editados")}
        />
        <StatCard
          title="Projetos finalizados"
          subtitle="Concluídos"
          value={projectFormsFinished}
          comment="Projetos com formulários finalizados"
          icon="FaFolderOpen"
          accent="wineMid"
          onClick={() => console.log("abrir projetos finalizados")}
          onViewMore={() => console.log("ver mais projetos")}
        />
        <StatCard
          title="Templates aplicados"
          subtitle="Uso de modelos"
          value={templatesUsed}
          comment="Templates usados em formulários"
          icon="RiFileList3Line"
          accent="wineDeep"
          onClick={() => console.log("abrir templates usados")}
          onViewMore={() => console.log("ver mais templates")}
        />
      </div>

      <div className={styles.recentSection}>
        <div className={styles.recentHeader}>
          <h3>Últimos formulários utilizados</h3>
          <button className={styles.viewAllBtn} onClick={() => navigate("proprio")}>Ver todos</button>
        </div>

        <div className={styles.recentList}>
          {recent.length === 0 ? (
            <div className={styles.emptyRecent}>Nenhum formulário usado recentemente.</div>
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
                lastEditorName={f.updatedBy ?? undefined}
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

export default GeneralFormsLayout;