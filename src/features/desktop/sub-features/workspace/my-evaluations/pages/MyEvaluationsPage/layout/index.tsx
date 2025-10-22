import MyEvaluationsHeader from "../components/header/MyEvaluationsHeader";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import MyEvaluationsToolbar from "../components/toolbar/MyEvaluationsToolbar";
import MyEvaluationsGrid from "../components/grid/MyEvaluationsGrid";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import MobileMyEvaluationList from "../components/list/MobileMyEvaluationsList";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { mockMyEvaluations } from "@/shared/mocks/myEvaluationsMockData";

const MyEvalutationLayout = () => {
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
                    {
                        isMobileLargeDown
                            ? <MobileMyEvaluationList myEvaluations={myEvaluations} />
                            : <MyEvaluationsGrid myEvaluations={myEvaluations} />
                    }
                </div>
            </div>
        </section>
    )
}

export default MyEvalutationLayout;