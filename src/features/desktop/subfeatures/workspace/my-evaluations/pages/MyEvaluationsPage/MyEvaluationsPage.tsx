import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { mockMyEvaluations } from "@/shared/mocks/myEvaluationsMockData";
import MyEvaluationsHeader from "./components/MyEvaluationsHeader";
import MyEvaluationsToolbar from "./components/MyEvaluationsToolbar";
import MobileMyEvaluationsList from "./components/MobileMyEvaluationsList";
import MyEvaluationsGrid from "./components/MyEvaluationsGrid";

const MyEvalutationsPage = () => {
  const { handleSearch, onSearchChange, search } = useSearchInput();
  const { isMobileLargeDown } = useResponsive();
  const myEvaluations = mockMyEvaluations;

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <MyEvaluationsHeader />
        <div className={baseStyles.contentBox}>
          <MyEvaluationsToolbar
            search={search}
            onSearch={handleSearch}
            onSearchChange={onSearchChange}
          />
          {isMobileLargeDown ? (
            <MobileMyEvaluationsList myEvaluations={myEvaluations} />
          ) : (
            <MyEvaluationsGrid myEvaluations={myEvaluations} />
          )}
        </div>
      </div>
    </section>
  );
};

export default MyEvalutationsPage;
