import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import * as Styled from "./UserButton.styled";
import { UserButtonProps } from "./types";

const UserButton: React.FC<UserButtonProps> = ({ userName, accountImageUri, open, onToggle }) => {
  const firstName = userName.split(" ")[0];

  return (
    <Styled.Container onClick={onToggle}>
      <Styled.Avatar>
        {accountImageUri ? (
          <Styled.AvatarImage src={accountImageUri} alt="Avatar Usuário" />
        ) : (
          <BaseIcon
            style={{ borderRadius: "40%" }}
            name="FaUser"
            color="#fff"
            size={20}
          />
        )}
      </Styled.Avatar>
      <Styled.UserName>{firstName}</Styled.UserName>
      <BaseIcon
        name={open ? "FaChevronUp" : "FaChevronDown"}
        color="#ded5d5"
        size={14}
      />
    </Styled.Container>
  );
};

export default UserButton;
