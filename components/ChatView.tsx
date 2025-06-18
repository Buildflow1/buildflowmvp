import React, { useState, useRef, useEffect } from 'react';
import { ChatThread, ChatMessage, User } from '../types';
import Button from './common/Button';
import { PaperAirplaneIcon, UserCircleIcon, UsersIcon } from './common/Icons';

interface ChatViewProps {
  chatThreads: ChatThread[];
  currentUser: User;
  onAddChatMessage: (threadId: string, messageText: string) => void;
  allUsers: User[];
}

const ChatView: React.FC<ChatViewProps> = ({ chatThreads, currentUser, onAddChatMessage, allUsers }) => {
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(chatThreads[0]?.id || null);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const selectedThread = chatThreads.find(thread => thread.id === selectedThreadId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedThread?.messages]);
  
  useEffect(() => { // Select first thread if available and none selected
    if(!selectedThreadId && chatThreads.length > 0) {
        setSelectedThreadId(chatThreads[0].id);
    }
  }, [chatThreads, selectedThreadId]);


  const handleSendMessage = () => {
    if (newMessage.trim() && selectedThreadId) {
      onAddChatMessage(selectedThreadId, newMessage.trim());
      setNewMessage('');
    }
  };

  const getParticipantNames = (participantIds: string[]): string => {
    if (participantIds.length === 0) return "קבוצה ריקה";
    return participantIds
      .map(id => allUsers.find(u => u.id === id)?.name || 'אלמוני')
      .join(', ');
  };

  const getThreadDisplayName = (thread: ChatThread): string => {
    if (thread.isGroupChat) return thread.name;
    const otherParticipantId = thread.participantIds.find(id => id !== currentUser.id);
    const otherParticipant = allUsers.find(u => u.id === otherParticipantId);
    return otherParticipant ? otherParticipant.name : "שיחה פרטית";
  };
  
  const getThreadDisplayIcon = (thread: ChatThread) => {
    if (thread.isGroupChat) {
        return <UsersIcon className="w-8 h-8 text-slate-500" />;
    }
    const otherParticipantId = thread.participantIds.find(id => id !== currentUser.id);
    const otherParticipant = allUsers.find(u => u.id === otherParticipantId);
    if (otherParticipant?.profilePictureUrl) {
        return <img src={otherParticipant.profilePictureUrl} alt={otherParticipant.name} className="w-8 h-8 rounded-full object-cover" />;
    }
    return <UserCircleIcon className="w-8 h-8 text-slate-500" />;
  }


  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-200px)] bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Sidebar - Chat Threads List */}
      <div className="w-full md:w-1/3 border-r border-slate-200 bg-slate-50 overflow-y-auto">
        <h3 className="p-4 text-lg font-semibold text-slate-700 border-b border-slate-200">שיחות</h3>
        {chatThreads.length === 0 && <p className="p-4 text-slate-500">אין שיחות זמינות.</p>}
        {chatThreads.map(thread => (
          <div
            key={thread.id}
            className={`p-4 cursor-pointer hover:bg-slate-100 border-b border-slate-200 ${selectedThreadId === thread.id ? 'bg-blue-50' : ''}`}
            onClick={() => setSelectedThreadId(thread.id)}
          >
            <div className="flex items-center space-x-3 space-x-reverse">
              {getThreadDisplayIcon(thread)}
              <div>
                <p className={`font-semibold ${selectedThreadId === thread.id ? 'text-blue-600' : 'text-slate-800'}`}>
                    {getThreadDisplayName(thread)}
                </p>
                {thread.isGroupChat && <p className="text-xs text-slate-500">משתתפים: {getParticipantNames(thread.participantIds)}</p>}
                {thread.messages.length > 0 && (
                    <p className="text-xs text-slate-400 truncate">
                        {thread.messages[thread.messages.length -1].senderName}: {thread.messages[thread.messages.length -1].text}
                    </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Chat Area */}
      <div className="w-full md:w-2/3 flex flex-col">
        {selectedThread ? (
          <>
            <div className="p-4 border-b border-slate-200 bg-slate-50">
              <h3 className="text-lg font-semibold text-slate-700">{getThreadDisplayName(selectedThread)}</h3>
              {selectedThread.isGroupChat && <p className="text-sm text-slate-500">משתתפים: {getParticipantNames(selectedThread.participantIds)}</p>}
            </div>
            <div className="flex-grow p-4 space-y-4 overflow-y-auto bg-slate-100">
              {selectedThread.messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs lg:max-w-md p-3 rounded-lg shadow ${msg.senderId === currentUser.id ? 'bg-blue-500 text-white' : 'bg-white text-slate-700'}`}>
                    <p className="font-semibold text-sm">{msg.senderName}</p>
                    <p>{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.senderId === currentUser.id ? 'text-blue-200' : 'text-slate-400'}`}>
                      {new Date(msg.timestamp).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t border-slate-200 bg-slate-50">
              <div className="flex items-center space-x-2 space-x-reverse">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="הקלד הודעה..."
                  className="flex-grow p-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
                <Button onClick={handleSendMessage} disabled={!newMessage.trim()} icon={<PaperAirplaneIcon className="w-5 h-5" />}>
                  שלח
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-grow flex items-center justify-center text-slate-500">
            <p>בחר שיחה כדי להציג הודעות.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatView;
