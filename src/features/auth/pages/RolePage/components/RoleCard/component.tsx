import styles from "./RoleCard.module.scss";
import { RoleCardProps } from "./types";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import ExplanationBlock from "@/shared/components/explanation/ExplanationBlock";
import BaseLink from "@/shared/components/toggle/link/BaseLink";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import UserRoleSelector from "./components/UserRoleSelector";

const RoleCard = ({ handleSelectRole }: RoleCardProps) => {
    const { navigateToMainRoot } = useMainNavigation();
    const { isBetween } = useResponsive();

    const isTabletOrAbove = isBetween("tablet", "desktopLarge");

    return (
        <div className={styles.cardContainer}>
            <div className={styles.helpButtonContainer}>
                <BaseLink
                    onClick={navigateToMainRoot}
                    variant="custom-circular-filled-gray"
                >
                    <BaseIcon name="FaQuestion" />
                </BaseLink>
            </div>
            <div className={styles.explanationContainer}>
                <ExplanationBlock
                    title="Quem é você?"
                    subTitle="Indique seu cargo a seguir para podermos começar."
                    variant={isTabletOrAbove ? "default" : "light"}
                />
            </div>

            {<UserRoleSelector handleOptionSelection={handleSelectRole} />}
        </div>
    );
};

export default RoleCard;
