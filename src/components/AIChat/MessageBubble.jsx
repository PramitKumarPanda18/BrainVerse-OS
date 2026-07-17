const MessageBubble = ({ message }) => {
  return (
    <div
      className={`message-bubble ${
        message.sender === "user" ? "user-message" : "ai-message"
      }`}
    >
      <p>{message.text}</p>
    </div>
  );
};

export default MessageBubble;