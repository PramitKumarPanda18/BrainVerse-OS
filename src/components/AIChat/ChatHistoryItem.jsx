const ChatHistoryItem = ({
  chat,
}) => {
  return (
    <div className="history-item">

      <span>
        {chat.title}
      </span>

    </div>
  );
};

export default ChatHistoryItem;