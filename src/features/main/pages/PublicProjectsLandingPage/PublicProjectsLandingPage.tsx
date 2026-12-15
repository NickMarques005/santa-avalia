import React from "react";
import styles from "./PublicProjectsLandingPage.module.scss";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import AwardedProjectsSection from "./components/AwardedProjectsSection";
import RecentProjectsSection from "./components/RecentProjectsSection";
import { usePageTitle } from "@/shared/hooks/ui/usePageTitle";

const PublicProjectsLandingPage: React.FC = () => {
  usePageTitle("Projetos");

  return (
    <div className={styles.page}>
      <div className={styles.contentWrapper}>
        <div className={styles.content}>
          <div className={styles.topRow}>
            <AppRouteBreadcrumb
              size="sm"
              labelMap={{ projetos: "Projetos" }}
              prefix={{ to: "/", label: "Página Inicial" }}
            />
          </div>

          {/* Seção 1: projetos premiados dos eventos que divulgaram resultados */}
          <AwardedProjectsSection />

          {/* Seção 2: Projetos recentes com link para explorar todos */}
          <RecentProjectsSection />
        </div>
      </div>
    </div>
  );
};

export default PublicProjectsLandingPage;
