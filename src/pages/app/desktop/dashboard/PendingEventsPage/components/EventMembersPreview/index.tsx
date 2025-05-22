import { AvatarGroup } from "@/shared-components/avatar/AvatarGroup";
import { UserData } from "@/types/user/UserTypes";
import { getRoleAvatarColor } from "@/utils/ui/colors/getRoleAvatarColor";

interface EventMembersPreviewProps {
    members: UserData[];
}

export const EventMembersPreview = ({ members }: EventMembersPreviewProps) => {
    const formattedMembers = members.map(member => ({
        _id: member._id,
        name: member.name,
        avatar: member.avatar,
        color: getRoleAvatarColor(member.role)
    }));

    return <AvatarGroup members={formattedMembers} />;
};