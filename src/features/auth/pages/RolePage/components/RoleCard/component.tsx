import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import styles from "./RoleCard.module.scss";
import { RoleCardProps } from "./types";
import { ExplanationBlock } from "@/shared/components/explanation/ExplanationBlock";
import { UserRoleSelector } from "./components/UserRoleSelector";
import { BaseLink } from "@/shared/components/toggle/link/BaseLink";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";

const RoleCard = ({ handleSelectRole }: RoleCardProps) => {
    const { navigateToMainRoot } = useMainNavigation();

    return (
        <div className={styles.cardContainer}>
            <div className={styles.explanationContainer}>
                <ExplanationBlock
                    title="Quem é você?"
                    subTitle="Indique seu cargo a seguir para podermos começar."
                />
            </div>

            <UserRoleSelector handleOptionSelection={handleSelectRole} />

            <div className={styles.helpButtonContainer}>
                <BaseLink
                    navigateTo={navigateToMainRoot}
                    variant="custom-circular-filled-gray"
                >
                    <BaseIcon name="FaQuestion" />
                </BaseLink>
            </div>
        </div>
    );
};

export default RoleCard;
