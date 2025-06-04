import { AvatarGroupProps } from "./types";
import * as Styled from "./AvatarGroup.styled";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";

const AvatarGroup: React.FC<AvatarGroupProps> = ({
    members,
    maxVisible = 3,
    label,
    size = 40
}) => {
    const overlap = size * 0.575;

    const visibleMembers = members.slice(0, maxVisible);
    const extraCount = members.length - maxVisible;
    const hasExtra = extraCount > 0;

    const containerWidth = `${(visibleMembers.length + (hasExtra ? 1 : 0)) * overlap + size * 0.425}px`;

    const finalLabel = label
        ? label
        : members.length === 1
        ? "1 membro"
        : `${members.length} membros`;

    return (
        <Styled.MembersWrapper>
            <Styled.AvatarsContainer style={{ width: containerWidth, height: size }}>
                {visibleMembers.map((member, index) => (
                    <Styled.AvatarWrapper
                        key={member._id}
                        style={{
                            left: `${index * overlap}px`,
                            zIndex: `${index + 1}`,
                            width: size,
                            height: size
                        }}
                    >
                        {member.avatar ? (
                            <Styled.AvatarImage src={member.avatar} alt={member.name} />
                        ) : (
                            <Styled.AvatarPlaceholder
                                style={{
                                    backgroundColor: member.color || "#bbb",
                                    width: size,
                                    height: size
                                }}
                            >
                                <BaseIcon name="FaUserLarge" size={size * 0.4} color="#fff" />
                            </Styled.AvatarPlaceholder>
                        )}
                    </Styled.AvatarWrapper>
                ))}

                {hasExtra && (
                    <Styled.AvatarWrapper
                        style={{
                            left: `${visibleMembers.length * overlap}px`,
                            zIndex: `${visibleMembers.length + 1}`,
                            width: size,
                            height: size
                        }}
                    >
                        <Styled.ExtraAvatar style={{ width: size, height: size, fontSize: size * 0.35 }}>
                            +{extraCount}
                        </Styled.ExtraAvatar>
                    </Styled.AvatarWrapper>
                )}
            </Styled.AvatarsContainer>

            <Styled.MembersText>{finalLabel}</Styled.MembersText>
        </Styled.MembersWrapper>
    );
};

export default AvatarGroup;