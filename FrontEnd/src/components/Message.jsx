import React, { useState, useRef, useEffect } from 'react';
import { FiEdit3, FiTrash2, FiCopy, FiX } from 'react-icons/fi';
import { Bot, User } from 'lucide-react';

const Message = ({
  message,
  sender,
  content,
  timestamp,
  userEmail,
  onDelete,
  onEdit
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(content);
  const [showContextMenu, setShowContextMenu] = useState(false);
  const contextMenuRef = useRef(null);
  const messageRef = useRef(null);
  const editTextareaRef = useRef(null);

  const isSender = sender === userEmail;
  const isAI = sender === 'AI@ai.com' || sender?.toLowerCase().includes('ai');

  // Handle outside click to close context menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        contextMenuRef.current && 
        !contextMenuRef.current.contains(event.target) &&
        messageRef.current &&
        !messageRef.current.contains(event.target)
      ) {
        setShowContextMenu(false);
        setIsEditing(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleContextMenu = (e) => {
    e.preventDefault();
    setShowContextMenu(true);
  };

  const handleSaveEdit = () => {
    if (editedContent.trim()) {
      onEdit(message._id, editedContent);
      setIsEditing(false);
      setShowContextMenu(false);
    }
  };

  const handleCancelEdit = () => {
    setEditedContent(content);
    setIsEditing(false);
    setShowContextMenu(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setShowContextMenu(false);
  };

  const formatTime = (ts) => {
    if (!ts) return "";
    try {
      const d = new Date(ts);
      if (!isNaN(d.getTime())) {
        return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      }
    } catch (e) {}
    return String(ts).slice(0, 10);
  };

  return (
    <div 
      ref={messageRef}
      onContextMenu={handleContextMenu}
      className={`relative flex ${isSender ? 'justify-end' : 'justify-start'} mb-3.5 group`}
    >
      {/* Message Container */}
      <div 
        className={`
          relative max-w-[85%] rounded-xl p-3 shadow-md transition-all duration-200
          ${isAI 
            ? 'bg-indigo-950/30 border border-indigo-800/40 text-zinc-200' 
            : isSender 
              ? 'bg-zinc-800/90 border border-zinc-700/60 text-zinc-100' 
              : 'bg-zinc-900/80 border border-zinc-800 text-zinc-300'
          }
        `}
        style={{ minWidth: "120px" }}
      >
        {/* Sender Name / Tag */}
        <div className="flex justify-between items-center gap-2 mb-1.5">
          <div className="flex items-center gap-1.5">
            {isAI ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shadow-sm">
                <Bot size={11} /> AI Assistant
              </span>
            ) : (
              <span className={`text-xs font-bold tracking-tight ${isSender ? 'text-white' : 'text-zinc-200'}`}>
                {sender?.split('@')[0] || sender}
              </span>
            )}
          </div>
          <span className="text-[10px] text-zinc-500 font-mono font-medium">
            {formatTime(timestamp)}
          </span>
        </div>

        {/* Message Content */}
        {isEditing ? (
          <div className="relative w-full">
            <textarea
              ref={editTextareaRef}
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              className="w-full p-2 bg-zinc-950 border border-zinc-700 rounded-lg text-xs text-zinc-100 focus:outline-none resize-none"
              rows={3}
              autoFocus
            />
          </div>
        ) : (
          <p className="text-xs sm:text-sm break-words leading-relaxed whitespace-pre-wrap">
            {content}
          </p>
        )}
      </div>

      {/* Context Menu */}
      {showContextMenu && (
        <div 
          ref={contextMenuRef}
          className="absolute z-50 right-0 top-full mt-1 bg-zinc-900 border border-zinc-800 shadow-xl rounded-xl py-1 w-36 text-zinc-200 text-xs"
        >
          {isSender && !isEditing && (
            <button
              onClick={() => {
                setIsEditing(true);
                setShowContextMenu(true);
              }}
              className="flex items-center w-full px-3 py-1.5 hover:bg-zinc-800 transition"
            >
              <FiEdit3 className="mr-2" /> Edit
            </button>
          )}
          
          {isEditing ? (
            <>
              <button
                onClick={handleSaveEdit}
                className="flex items-center w-full px-3 py-1.5 hover:bg-zinc-800 transition text-emerald-400"
              >
                Save
              </button>
              <button
                onClick={handleCancelEdit}
                className="flex items-center w-full px-3 py-1.5 hover:bg-zinc-800 transition"
              >
                <FiX className="mr-2" /> Cancel
              </button>
            </>
          ) : (
            <button
              onClick={handleCopy}
              className="flex items-center w-full px-3 py-1.5 hover:bg-zinc-800 transition"
            >
              <FiCopy className="mr-2" /> Copy
            </button>
          )}

          {isSender && onDelete && (
            <button
              onClick={() => {
                onDelete(message._id);
                setShowContextMenu(false);
              }}
              className="flex items-center w-full px-3 py-1.5 hover:bg-zinc-800 transition text-red-400"
            >
              <FiTrash2 className="mr-2" /> Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Message;