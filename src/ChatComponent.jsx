import { useState } from "react";
import useWebSocket from "./websocket";
const ChatComponent = () => {
  const { messages, sendMessage, isConnected, error, latestTime } =
    useWebSocket("ws://localhost:2345");
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim()) {
      sendMessage(message);
      setMessage("");
    }
  };

  return (
    <div className="border w-[90%] mx-auto mt-10 p-3">
      {isConnected ? (
        <h2 className="text-2xl font-bold text-green-400">React Chat App </h2>
      ) : (
        <h2 className="text-2xl font-bold text-red-600">React Chat App </h2>
      )}
      <p>Latest Message at: {latestTime || "N/A"}</p>
      {/* Message List */}
      <h3>Messages:</h3>
      <ul className="flex flex-col space-y-2">
        {messages.map((msg, index) => (
          <li
            key={index}
            className={`flex ${
              msg.sender === "client" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`p-3 rounded-lg max-w-xs break-words ${
                msg.sender === "client"
                  ? "bg-green-500 text-white"
                  : "bg-gray-600 text-white"
              }`}
            >
              <b>{msg.sender === "client" ? "You" : "Server"}</b>: {msg.text}
              <br />
              <div className="text-xs text-white px-1 py-0.5 rounded w-full flex justify-end">
                {new Date(msg.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Message Input */}
      <div className="w-full h-20 flex justify-center items-center">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="border w-[75%] ml-0.5 h-11 rounded pl-0.5"
        />
        <button
          onClick={handleSend}
          disabled={!isConnected}
          className="bg-black text-white h-11 px-3 rounded ml-1"
        >
          Send
        </button>
      </div>
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
    </div>
  );
};
export default ChatComponent;
