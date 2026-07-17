import { useState } from "react";
import "./AIChat.css";

import ChatHeader from "../../components/AIChat/ChatHeader";
import ChatSidebar from "../../components/AIChat/ChatSidebar";
import ChatWindow from "../../components/AIChat/ChatWindow";
import WelcomeScreen from "../../components/AIChat/WelcomeScreen";
import ChatInput from "../../components/AIChat/ChatInput";

const AIChat = () => {
  const [messages, setMessages] = useState([]);

  const [chatHistory] = useState([
    {
      id: 1,
      title: "React Roadmap",
    },
    {
      id: 2,
      title: "Placement Preparation",
    },
    {
      id: 3,
      title: "BrainVerse Ideas",
    },
  ]);

  return (
    <div className="ai-chat-page">

      <ChatSidebar
        chatHistory={chatHistory}
      />

      <div className="chat-container">

        <ChatHeader />

        {messages.length === 0 ? (
          <WelcomeScreen />
        ) : (
          <ChatWindow
            messages={messages}
          />
        )}

        <ChatInput
          setMessages={setMessages}
        />

      </div>

    </div>
  );
};

export default AIChat;