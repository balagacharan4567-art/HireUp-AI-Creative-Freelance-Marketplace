import React, { useState } from 'react';
import { Send, Paperclip, MessageSquare, CheckCircle2, Zap } from 'lucide-react';
import { INITIAL_MESSAGES } from '../../data/clientData';

export default function MessagesClient({ preselectedCreator }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [activeConvId, setActiveConvId] = useState(INITIAL_MESSAGES[0].id);
  const [inputMsg, setInputMsg] = useState('');

  const activeConv = messages.find(m => m.id === activeConvId) || messages[0];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const newMsgObj = {
      sender: 'client',
      text: inputMsg,
      time: 'Just now'
    };

    setMessages(prev => prev.map(m => {
      if (m.id === activeConvId) {
        return {
          ...m,
          lastMessage: inputMsg,
          time: 'Just now',
          conversation: [...m.conversation, newMsgObj]
        };
      }
      return m;
    }));

    setInputMsg('');
  };

  return (
    <div className="py-8">
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold font-display text-white tracking-tight">
          Client Messages
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Direct messaging with hired creators & shortlisted applicants.
        </p>
      </div>

      {/* Messaging Layout Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 rounded-3xl bg-white/[0.03] border border-white/10 overflow-hidden backdrop-blur-2xl min-h-[500px]">
        
        {/* Left Sidebar: Conversations List */}
        <div className="border-r border-white/10 p-4 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 px-2">
            Active Chats
          </div>

          {messages.map(m => (
            <div
              key={m.id}
              onClick={() => setActiveConvId(m.id)}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                activeConvId === m.id
                  ? 'bg-purple-950/50 border-purple-500/50'
                  : 'bg-white/[0.02] border-white/5 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${m.creatorAvatarBg} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                  {m.creatorInitials}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white truncate">{m.creatorName}</span>
                    <span className="text-[10px] text-slate-500">{m.time}</span>
                  </div>
                  <div className="text-[11px] text-purple-300 truncate">{m.projectTitle}</div>
                  <div className="text-xs text-slate-400 truncate mt-0.5">{m.lastMessage}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Main Chat Area */}
        <div className="md:col-span-2 p-6 flex flex-col justify-between">
          
          {/* Chat Header */}
          <div className="pb-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activeConv.creatorAvatarBg} flex items-center justify-center text-white font-bold text-xs`}>
                {activeConv.creatorInitials}
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">{activeConv.creatorName}</h3>
                <div className="text-xs text-cyan-400 font-semibold">{activeConv.projectTitle}</div>
              </div>
            </div>

            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Online
            </span>
          </div>

          {/* Messages Feed */}
          <div className="py-6 space-y-4 max-h-[350px] overflow-y-auto">
            {activeConv.conversation.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${msg.sender === 'client' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'client'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-br-none'
                      : 'bg-white/10 border border-white/10 text-slate-200 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-slate-500 mt-1 px-1">{msg.time}</span>
              </div>
            ))}
          </div>

          {/* Message Input Form */}
          <form onSubmit={handleSendMessage} className="pt-4 border-t border-white/10 flex items-center gap-2">
            <button
              type="button"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
              title="Attach File"
            >
              <Paperclip className="w-4 h-4" />
            </button>

            <input
              type="text"
              placeholder="Type message to creator..."
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
            />

            <button
              type="submit"
              className="p-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white shadow-md shadow-purple-600/30 transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}
