import ChatHistoryItem from "./ChatHistoryItem";

const ChatSidebar = ({
  chatHistory,
}) => {
  return (
    <div className="chat-sidebar">

      <h3>Recent Chats</h3>

      {chatHistory.map((chat) => (

        <ChatHistoryItem
          key={chat.id}
          chat={chat}
        />

      ))}

    </div>
  );
};

export default ChatSidebar;