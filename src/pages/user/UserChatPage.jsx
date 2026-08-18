import { useState, useEffect, useContext, useCallback } from 'react';
import API from '../../api/axios';
import { AuthContext } from '../../context/AuthContext';
import { SocketContext } from '../../context/SocketContext';
import { MessageSquare, Send, User, ShieldCheck } from 'lucide-react';

export const UserChatPage = () => {
  const { user } = useContext(AuthContext);
  const { socket } = useContext(SocketContext);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchMessages = useCallback(async () => {
    try {
      const { data } = await API.get('/chat/messages');
      setMessages(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setTimeout(() => fetchMessages(), 0);

    if (socket) {
      socket.on('chat_message', (msg) => {
        if (msg.senderId === user._id || msg.receiverId === user._id) {
          setMessages((prev) => [...prev, msg]);
        }
      });
    }

    return () => {
      if (socket) socket.off('chat_message');
    };
  }, [socket, user, fetchMessages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const msgText = input;
    setInput('');

    try {
      // Send to admin (receiverId not needed for user-to-admin)
      await API.post('/chat/messages', { message: msgText });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-6rem)] flex flex-col space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <MessageSquare className="w-6 h-6 text-emerald-400" />
          <span>Support & Admin Chat</span>
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">
          Direct communication line with Wildlife Officers and System Administrators.
        </p>
      </div>

      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl p-4 overflow-y-auto space-y-4 shadow-xl">
        {loading ? (
          <p className="text-slate-400 text-center py-4">Loading messages...</p>
        ) : messages.length === 0 ? (
          <p className="text-slate-500 text-center py-8">
            No previous chat messages. Send a message below to start chatting with Admin.
          </p>
        ) : (
          messages.map((m) => (
            <div
              key={m._id}
              className={`flex items-start space-x-3 ${
                m.senderRole === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 ${
                  m.senderRole === 'user'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-purple-600 text-white'
                }`}
              >
                {m.senderRole === 'user' ? <User className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-xl rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.senderRole === 'user'
                    ? 'bg-emerald-600 text-white rounded-tr-none'
                    : 'bg-slate-800 border border-slate-700/60 text-slate-200 rounded-tl-none'
                }`}
              >
                <div className="text-[10px] opacity-75 font-semibold mb-1">
                  {m.senderName} ({m.senderRole.toUpperCase()})
                </div>
                {m.message}
                <div className="text-[9px] opacity-60 text-right mt-1">
                  {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSend} className="flex items-center space-x-2 bg-slate-900 border border-slate-800 p-2 rounded-xl">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type message to Admin..."
          className="flex-1 bg-slate-800/80 border border-slate-700 px-4 py-2.5 rounded-lg text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
        />
        <button
          type="submit"
          className="p-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};
