// ChatConversationHeader.tsx
import styles from "./ChatConversationHeader.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { ChatConversationHeaderProps } from "./types";
import images from "@/shared/utils/ui/images/images";
import AvatarGroup from "@/shared/components/group/AvatarGroup";
import { getRoleAvatarColor } from "@/shared/utils/ui/colors/getRoleAvatarColor";

const ChatConversationHeader = ({
  group, onBack, canGoBack,
  onChatMembers
}: ChatConversationHeaderProps) => {

  const formattedAvatarOnChatMembers = onChatMembers.map((member) => ({
    id: member.id,
    name: member.name,
    avatar: member.avatar,
    color: getRoleAvatarColor(member.role),
  }));

  return (
    <div className={styles.header}>
      <div className={styles.actions}>
        {canGoBack && (
          <button className={styles.actionButton} onClick={onBack}>
            <BaseIcon name="FaArrowLeft" color={"#333"} />
          </button>
        )}

        <button onClick={() => console.log("Configurações do grupo de chat")} className={styles.actionButton}>
          <BaseIcon name={"TbSettings2"} color={"#333"}/>
        </button>
      </div>

      <div className={styles.content}>
        <div className={styles.iconContainer}>
          <img className={styles.groupImage} src={images.chat_images.logo.santaavalia_group_chat_icon_default} alt="imagem-grupo-de-chat" />
        </div>
        <div className={styles.titleContainer}>
          <h3 className={styles.title}>{group.title}</h3>
          <div className={styles.membersOnChat}>
            <AvatarGroup
              multipleMembersLabel={"online"}
              singleMemberLabel={"online"}
              noMembersLabel={"Não há nenhum membro no grupo agora"}
              members={formattedAvatarOnChatMembers}
              size={28}
              maxVisible={4}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatConversationHeader;