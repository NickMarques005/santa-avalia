import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import * as Styled from "./component.styled";
import { RoleCardProps } from "./types";
import { ExplanationBlock } from "@/shared/components/explanation/ExplanationBlock";
import { UserRoleSelector } from "./components/UserRoleSelector";
import { BaseLink } from "@/shared/components/toggle/link/BaseLink";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";

const RoleCard = ({ handleSelectRole }: RoleCardProps) => {
    const { navigateToMainRoot } = useMainNavigation();

    return (
        <Styled.CardContainer>
            <Styled.ExplanationContainer>
                <ExplanationBlock
                    title="Quem é você?"
                    subTitle="Indique seu cargo a seguir para podermos começar."
                />
            </Styled.ExplanationContainer>

            <UserRoleSelector handleOptionSelection={handleSelectRole} />

            <Styled.HelpButtonContainer>
                <BaseLink
                    navigateTo={navigateToMainRoot}
                    variant="custom-circular-filled-gray"
                >
                    <BaseIcon name="FaQuestion" />
                </BaseLink>
            </Styled.HelpButtonContainer>
        </Styled.CardContainer>
    );
};

export default RoleCard;
