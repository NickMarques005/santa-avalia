import { UserRole } from "@/types/auth/UserRoleTypes";

import "./styles.css";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import ToggleLink from "@/shared-components/toggle/link/GenericLink";
import UserRoleSelector from "../../base/UserRoleSelector";
import ExplanationBlock from "@/shared-components/explanation/ExplanationBlock";

interface RoleCardProps {
    handleSelectRole: (option: UserRole) => void;
}

const RoleCard = ({ handleSelectRole }: RoleCardProps) => {
    return (
        <div className="authentication-card card-role">
            <div className="role-explanation-container">
                <ExplanationBlock
                    title="Quem é você?"
                    subTitle="Indique seu papel a seguir para podermos começar."
                    
                />
            </div>

            <UserRoleSelector 
            handleOptionSelection={handleSelectRole} 
            />

            <div className="help-widget-card">
                <ToggleLink
                    href="/"
                    variant="custom-circular-filled custom-filled-gray"
                >
                    <BaseIcon name="FaQuestion" />
                </ToggleLink>
            </div>
        </div>
    );
};

export default RoleCard;