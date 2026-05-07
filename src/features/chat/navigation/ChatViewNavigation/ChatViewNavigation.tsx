import { EventChatType } from "@/shared/types/features/chat/chat.types";
import { useMyEvents } from "@/app/contexts/global/app/event/MyEventsContext";
import { useEventGroupChat } from "@/app/contexts/global/app/chat/EventGroupChatContext";
import ChatEventsView from "../../views/ChatEventsView";
import GroupChatView from "../../views/GroupChatView/GroupChatView";
import ChatConversationView from "../../views/ChatConversationView";
import { EventChatGroup } from "@/shared/types/features/chat/event-group-chat.types";
import { mockGroupMembers } from "@/shared/mocks/chatGroupMembersMockData";
import { mockOnChatMemberIds } from "@/shared/mocks/onChatMemberMockData";
import { useChatInternalNavigation } from "@/app/contexts/global/app/chat/ChatInternalNavigationContext";
import BaseViewNavigation from "@/shared/components/navigation/BaseViewNavigation";

const ChatViewNavigation = () => {
  const {
    currentView,
    navigateTo,
    goBack,
    canGoBack,
    isNavigatingForward,
    selectedEvent,
    setSelectedEvent,
    selectedGroup,
    setSelectedGroup,
  } = useChatInternalNavigation();

  const { myEvents, loading: loadingEvents } = useMyEvents();
  const { groupChats, loading: loadingGroups } = useEventGroupChat();

  const eventChatList: EventChatType[] = myEvents.map((event) => ({
    id: event.id,
    name: event.name,
  }));

  const renderCurrentView = () => {
    switch (currentView) {
      case "events": {
        return (
          <ChatEventsView
            events={eventChatList}
            onSelectEvent={(event) => {
              setSelectedEvent(event);
              navigateTo("groups");
            }}
            loading={loadingEvents}
          />
        );
      }
      case "groups": {
        if (!selectedEvent) return null;
        const filteredGroups: EventChatGroup[] = groupChats.filter(
          (group) => group.eventId === selectedEvent.id,
        );

        return (
          <GroupChatView
            event={selectedEvent}
            groups={filteredGroups}
            onSelectGroup={(group) => {
              setSelectedGroup(group);
              navigateTo("chat");
            }}
            onBack={goBack}
            canGoBack={canGoBack}
            loading={loadingGroups}
          />
        );
      }
      case "chat": {
        if (!selectedGroup) return null;

        const allMembers = mockGroupMembers[selectedGroup.id] || [];
        const onChatIds = mockOnChatMemberIds[selectedGroup.id] || [];

        const onChatMembers = allMembers.filter((member) =>
          onChatIds.includes(member.id),
        );
        return (
          <ChatConversationView
            group={selectedGroup}
            onBack={goBack}
            canGoBack={canGoBack}
            members={allMembers}
            onChatMembers={onChatMembers}
          />
        );
      }
      default:
        return null;
    }
  };

  return (
    <div style={{ height: "100%" }}>
      <BaseViewNavigation
        currentView={currentView}
        renderView={() => renderCurrentView() as React.ReactElement | null}
        isNavigatingForward={isNavigatingForward}
        navAnimation="wait"
        animationPreset="chat"
      />
    </div>
  );
};

export default ChatViewNavigation;
