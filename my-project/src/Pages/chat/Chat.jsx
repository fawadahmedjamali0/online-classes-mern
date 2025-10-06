import { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000", { withCredentials: true });

const Chat = ({ courseId, user }) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socket.emit("joinRoom", courseId);

    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("receiveMessage");
  }, [courseId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!message.trim()) return;

    const msgData = {
      userId: user._id,
      userName: user.name,
      courseId,
      text: message,
      timestamp: new Date(),
    };

    // Only emit; DO NOT add locally
    socket.emit("sendMessage", msgData);
    setMessage(""); // clear input
  };

  return (
    <div className="flex flex-col w-96 h-[600px] border rounded-xl overflow-hidden bg-gray-50 shadow-lg">
      <div className="bg-blue-600 text-white font-bold p-4 text-center text-lg shadow-md">
        Course Chat
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex items-end max-w-[70%] ${
              m.userId === user._id ? "ml-auto justify-end" : "mr-auto"
            }`}
          >
            {m.userId !== user._id && (
              <div className="w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center text-white mr-2">
                {m.userName.charAt(0)}
              </div>
            )}
            <div
              className={`flex flex-col p-3 rounded-2xl shadow-md break-words ${
                m.userId === user._id
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-gray-200 text-gray-800 rounded-bl-none"
              }`}
            >
              <div className="text-xs font-semibold mb-1">{m.userName}</div>
              <div className="text-sm">{m.text}</div>
              <div className="text-[10px] text-gray-500 mt-1 text-right">
                {new Date(m.timestamp).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="flex p-3 border-t bg-white shadow-inner">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring focus:ring-blue-400 shadow-sm"
        />
        <button
          onClick={sendMessage}
          className="ml-3 px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow-md transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
