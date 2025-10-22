import styles from "./GroupChatListView.module.scss";
import EventHeader from "./components/EventHeader";
import GroupChatList from "./components/GroupChatList";
import { GroupChatListViewProps } from "./types";

const GroupChatListView = ({
    event,
    groups,
    onSelectGroup,
    onBack,
    canGoBack
}: GroupChatListViewProps) => {
    return (
        <div className={styles.viewContainer}>
            <EventHeader event={event} onBack={onBack} canGoBack={canGoBack} />
            <GroupChatList event={event} groups={groups} onSelectGroup={onSelectGroup} />
        </div>
    );
};

export default GroupChatListView;