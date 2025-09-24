// components/HealthChatBot.jsx
"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const HealthChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [chat, setChat] = useState([
    { sender: "bot", text: "Hi! Need help with yoga or wellness?" },
  ]);

  const handleUserMessage = (message) => {
    const newChat = [...chat, { sender: "user", text: message }];

    const botReply = getBotResponse(message);
    setChat([...newChat, { sender: "bot", text: botReply }]);
  };

  const getBotResponse = (msg) => {
    msg = msg.toLowerCase();
    if (msg.includes("back")) return "Try Cobra Pose and Child’s Pose!";
    if (msg.includes("stress"))
      return "Deep breathing and Forward Fold will help 🌿";
    if (msg.includes("routine"))
      return "Try Sun Salutation (Surya Namaskar) 5 rounds ☀️";
    return "I’m still learning! Try asking about stress, back pain, or routines.";
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 p-4 bg-white/30 backdrop-blur-md rounded-full shadow-lg border border-white hover:scale-105 transition"
      >
        <MessageCircle className="text-black" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-20 right-6 w-80 bg-white/50 backdrop-blur-md rounded-2xl shadow-xl p-4 border border-white"
        >
          <div className="h-60 overflow-y-auto space-y-2">
            {chat.map((c, i) => (
              <div
                key={i}
                className={`px-3 py-2 rounded-lg max-w-[80%] ${
                  c.sender === "bot"
                    ? "bg-purple-100 text-left"
                    : "bg-blue-200 self-end ml-auto text-right"
                }`}
              >
                {c.text}
              </div>
            ))}
          </div>
          <ChatInput onSend={handleUserMessage} />
        </motion.div>
      )}
    </>
  );
};

const ChatInput = ({ onSend }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSend(input.trim());
      setInput("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex mt-2">
      <input
        className="flex-1 px-3 py-2 rounded-l-md bg-white text-black border border-gray-300 outline-none"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask something..."
      />
      <button
        type="submit"
        className="px-4 bg-purple-500 text-white rounded-r-md hover:bg-purple-600"
      >
        Send
      </button>
    </form>
  );
};

export default HealthChatBot;
