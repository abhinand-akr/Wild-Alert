import { useState, useEffect, useContext, useRef, useCallback } from 'react';
import API from '../../api/axios';
import { AuthContext } from '../../context/AuthContext';
import { SocketContext } from '../../context/SocketContext';
import { MessageSquare, Send } from 'lucide-react';

export const AdminChatPage = () => {
  const { user } = useContext(AuthContext);
  const { socket } = useContext(SocketContext);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loadingUsers, setLoadingUsers] = useState(true);
  const chatEndRef = useRef(null);

  const fetchUsers = useCallback(async () => {
    try {
      const { data } = await API.get('/chat/users');
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingUsers(false);
    }
  }, []);

  useEffect(() => {
    setTimeout(() => fetchUsers(), 0);
  }, [fetchUsers]);

  useEffect(() => {
    if (!selectedUser) return;

    const fetchChatHistory = async () => {
      try {
        const { data } = await API.get(`/chat/${selectedUser._id}`);
        setMessages(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchChatHistory();
  }, [selectedUser]);

  useEffect(() => {
    if (!socket) return;

    const handleReceiveMessage = (msg) => {
      if (
        selectedUser &&
        (msg.senderId === selectedUser._id || msg.receiverId === selectedUser._id)
      ) {
        setMessages((prev) => [...prev, msg]);
      }
    };

    socket.on('chat_message', handleReceiveMessage);
    return () => socket.off('chat_message', handleReceiveMessage);
  }, [socket, selectedUser]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedUser) return;

    const msgPayload = {
      receiverId: selectedUser._id,
      message: inputText.trim()
    };

    try {
      const { data } = await API.post('/chat/messages', msgPayload);
      setMessages((prev) => [...prev, data]);

      if (socket) {
        socket.emit('chat_message', data);
      }

      setInputText('');
    } catch (err) {
      console.error('Failed to send message', err);
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col md:flex-row bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
      {/* Sidebar - User List */}
      <div className="w-full md:w-80 border-r border-slate-800 flex flex-col bg-slate-900/80">
        <div className="p-4 border-b border-slate-800">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-emerald-400" />
            <span>Citizen Helplines</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">Select a registered user to open chat thread</p>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60">
          {loadingUsers ? (
            <p className="p-4 text-xs text-slate-400 text-center">Loading user channels...</p>
          ) : users.length === 0 ? (
            <p className="p-4 text-xs text-slate-500 text-center">No users available.</p>
          ) : (
            users.map((u) => (
              <button
                key={u._id}
                onClick={() => setSelectedUser(u)}
                className={`w-full p-4 text-left flex items-center space-x-3 transition hover:bg-slate-800/50 ${
                  selectedUser?._id === u._id ? 'bg-slate-800 border-l-4 border-emerald-500' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-slate-700 text-white font-bold flex items-center justify-center text-sm flex-shrink-0">
                  {u.name.charAt(0).toUpperCase()}
                </div>
                <div className="overflow-hidden">
                  <div className="text-sm font-semibold text-white truncate">{u.name}</div>
                  <div className="text-xs text-slate-400 truncate">{u.city} • {u.phone}</div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Main Chat Conversation */}
      <div className="flex-1 flex flex-col bg-slate-950/40">
        {selectedUser ? (
          <>
            {/* Header */}
            <div className="p-4 border-b border-slate-800 bg-slate-900 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">{selectedUser.name}</h3>
                <p className="text-xs text-slate-400">{selectedUser.email} • Region: {selectedUser.city}</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {messages.length === 0 ? (
                <div className="text-center text-xs text-slate-500 py-12">
                  No previous conversation history with {selectedUser.name}.
                </div>
              ) : (
                messages.map((m) => {
                  const isMe = m.senderId === user?._id || m.senderId?._id === user?._id;
                  return (
                    <div key={m._id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-md px-4 py-2.5 rounded-2xl text-sm ${
                          isMe
                            ? 'bg-emerald-600 text-white rounded-br-none'
                            : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none'
                        }`}
                      >
                        <p>{m.message}</p>
                        <p className="text-[10px] text-right mt-1 opacity-70">
                          {new Date(m.timestamp || m.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Reply to ${selectedUser.name}...`}
                className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="p-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition shadow-lg"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-500">
            <MessageSquare className="w-12 h-12 mb-3 text-slate-700" />
            <h3 className="text-base font-bold text-slate-400">Select a citizen from the list</h3>
            <p className="text-xs text-slate-600 mt-1 max-w-sm">
              Initiate direct messaging support with citizens reporting emergency wildlife situations.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
