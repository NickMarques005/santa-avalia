import AvatarGroup from '@/shared/components/avatar/AvatarGroup';
import { getRoleAvatarColor } from '@/shared/utils/ui/colors/getRoleAvatarColor';

import styles from './EventMembersPreview.module.scss';
import { EventMembersPreviewProps } from './types';

const EventMembersPreview = ({ members }: EventMembersPreviewProps) => {
  const formattedMembers = members.map((member) => ({
    _id: member._id,
    name: member.name,
    avatar: member.avatar,
    color: getRoleAvatarColor(member.role),
  }));

  return (
    <div className={styles.membersWrapper}>
      <AvatarGroup members={formattedMembers} />
      <span className={styles.membersText}>{members.length} membros</span>
    </div>
  );
};

export default EventMembersPreview;
