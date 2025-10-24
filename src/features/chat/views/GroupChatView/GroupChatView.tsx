import styles from "./GroupChatView.module.scss";
import EventHeader from "../../components/GroupChatHeader";
import GroupChatList from "../../components/GroupChatList";
import { GroupChatViewProps } from "./types";

const GroupChatView = ({
    event,
    groups,
    onSelectGroup,
    onBack,
    canGoBack
}: GroupChatViewProps) => {
    return (
        <div className={styles.viewContainer}>
            <EventHeader event={event} onBack={onBack} canGoBack={canGoBack} />
            <GroupChatList event={event} groups={groups} onSelectGroup={onSelectGroup} />
        </div>
    );
};

export default GroupChatView;