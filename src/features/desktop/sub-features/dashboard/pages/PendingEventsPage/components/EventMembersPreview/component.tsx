import { AvatarGroup } from '@/shared/components/avatar/AvatarGroup';
import { getRoleAvatarColor } from '@/shared/utils/ui/colors/getRoleAvatarColor';

import * as Styled from './component.styled';
import { EventMembersPreviewProps } from './types';

const EventMembersPreview = ({ members }: EventMembersPreviewProps) => {
  const formattedMembers = members.map((member) => ({
    _id: member._id,
    name: member.name,
    avatar: member.avatar,
    color: getRoleAvatarColor(member.role),
  }));

  return (
    <Styled.MembersWrapper>
      <AvatarGroup members={formattedMembers} />
      <Styled.MembersText>{members.length} membros</Styled.MembersText>
    </Styled.MembersWrapper>
  );
};

export default EventMembersPreview;
