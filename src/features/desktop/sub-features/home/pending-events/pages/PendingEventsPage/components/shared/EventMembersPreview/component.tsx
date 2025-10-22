import AvatarGroup from '@/shared/components/group/AvatarGroup';
import { getRoleAvatarColor } from '@/shared/utils/ui/colors/getRoleAvatarColor';

import styles from './EventMembersPreview.module.scss';
import { EventMembersPreviewProps } from './types';

const EventMembersPreview = ({ members }: EventMembersPreviewProps) => {
  const formattedMembers = members.map((member) => ({
    id: member.id,
    name: member.name,
    avatar: member.avatar,
    color: getRoleAvatarColor(member.role),
  }));

  return (
    <div className={styles.membersWrapper}>
      <AvatarGroup
        members={formattedMembers}
        singleMemberLabel={"membro participando"}
        multipleMembersLabel={"membros participando"} />
    </div>
  );
};

export default EventMembersPreview;
