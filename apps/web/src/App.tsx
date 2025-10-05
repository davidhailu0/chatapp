import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import socket from "./utils/socket";
import { getMessages } from "./service/messageAPI";

interface Message {
  id: string;
  text: string;
  userId: number;
  createdAt: Date;
}

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [user, setUser] = useState({
    userId: -1,
    username: "",
  });
  const [inputText, setInputText] = useState("");
  const [login, setLogin] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchMessages() {
      const messages = await getMessages();
      setMessages(messages);
    }

    fetchMessages();
  }, []);

  useEffect(() => {
    socket.on("new_message", (msg) => {
      if (user.userId != msg.userId) setMessages((prev) => [...prev, msg]);
    });
    socket.on("joined_user", (data) => {
      if (user.userId == -1) {
        setUser((prev) => ({ ...prev, userId: data }));
      }
    });

    return () => {
      socket.off("new_message");
    };
  }, [user]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (inputText.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: inputText,
        userId: user.userId,
        createdAt: new Date(),
      };
      socket.emit("send_message", {
        message: inputText,
        userId: user.userId,
      });
      setMessages([...messages, newMessage]);
      setInputText("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handLogin = () => {
    socket.emit("join_room", user.username);
    setLogin(true);
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      {!login ? (
        <div className="grid gap-4">
          <p className="font-bold text-xl">Welcome to Chatroom</p>
          <div className="flex justify-center items-center gap-4">
            <input
              className="border border-slate-300 rounded-xl px-4 py-3 w-11/12"
              value={user.username}
              onChange={(e) =>
                setUser((prev) => ({
                  ...prev,
                  username: e.target.value,
                }))
              }
              onKeyDown={(e: React.KeyboardEvent) => {
                if (e.key === "Enter" && user.username !== "") {
                  handLogin();
                }
              }}
            />
            <button
              onClick={handLogin}
              disabled={user.username == ""}
              className="bg-blue-500 hover:bg-blue-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl p-3 transition-colors duration-200"
            >
              Enter
            </button>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-4xl h-[600px] bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">
          <div className="bg-white border-b border-slate-200 px-6 py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-semibold">
                CR
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-800">
                  Chat Room
                </h2>
                <p className="text-sm text-slate-500">Online</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.userId === user.userId ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${
                    message.userId === user.userId
                      ? "bg-blue-500 text-white rounded-br-sm"
                      : "bg-slate-100 text-slate-800 rounded-bl-sm"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.userId === user.userId
                        ? "text-blue-100"
                        : "text-slate-500"
                    }`}
                  >
                    {formatTime(message.createdAt)}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="bg-white border-t border-slate-200 px-6 py-4">
            <div className="flex items-end space-x-3">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Type a message..."
                className="flex-1 resize-none border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
                rows={1}
              />
              <button
                onClick={handleSend}
                disabled={!inputText.trim()}
                className="bg-blue-500 hover:bg-blue-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl p-3 transition-colors duration-200"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
