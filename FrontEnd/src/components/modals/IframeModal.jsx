import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TbX, TbExternalLink, TbEdit, TbCheck } from "react-icons/tb";

const IframeModal = ({ isOpen, onClose, iframeUrl, onUrlChange }) => {
  const [editableUrl, setEditableUrl] = useState(iframeUrl || '');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setEditableUrl(iframeUrl || '');
  }, [iframeUrl]);

  const handleOpenInNewTab = () => {
    if (editableUrl) {
      window.open(editableUrl, '_blank');
    }
  };

  const handleUrlEdit = () => {
    setIsEditing(true);
  };

  const handleUrlSave = () => {
    setIsEditing(false);
    onUrlChange(editableUrl);
  };

  const handleUrlKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleUrlSave();
    }
    if (e.key === 'Escape') {
      setIsEditing(false);
      setEditableUrl(iframeUrl || '');
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-8"
          onClick={handleBackdropClick}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-5xl h-[80vh] bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-zinc-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header / Address bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-zinc-950/80 border-b border-zinc-800/80">
              <div className="flex items-center gap-3 flex-1 min-w-0 pr-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                  <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                  <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                </div>

                <div className="flex items-center gap-2 text-xs text-zinc-300 font-mono bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-xl flex-1 max-w-lg">
                  {isEditing ? (
                    <input
                      type="text"
                      value={editableUrl}
                      onChange={(e) => setEditableUrl(e.target.value)}
                      onKeyDown={handleUrlKeyPress}
                      onBlur={handleUrlSave}
                      className="bg-transparent outline-none text-zinc-100 flex-1 min-w-0"
                      autoFocus
                    />
                  ) : (
                    <span className="truncate flex-1">{editableUrl || "https://..."}</span>
                  )}
                  <button
                    onClick={isEditing ? handleUrlSave : handleUrlEdit}
                    className="text-zinc-400 hover:text-white transition cursor-pointer"
                    title={isEditing ? "Save URL" : "Edit URL"}
                  >
                    {isEditing ? <TbCheck size={14} /> : <TbEdit size={14} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleOpenInNewTab}
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800/80 rounded-xl transition cursor-pointer"
                  title="Open in new tab"
                >
                  <TbExternalLink size={17} />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800/80 rounded-xl transition cursor-pointer"
                  title="Close preview"
                >
                  <TbX size={17} />
                </button>
              </div>
            </div>

            {/* Content iframe */}
            <div className="flex-1 bg-zinc-950 p-2 overflow-hidden">
              <div className="w-full h-full bg-white rounded-xl overflow-hidden shadow-inner">
                {editableUrl ? (
                  <iframe
                    src={editableUrl}
                    className="w-full h-full border-none"
                    title="Code Preview"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full bg-zinc-950 text-zinc-500 gap-3">
                    <div className="w-8 h-8 border-2 border-zinc-600 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-xs font-mono">Initializing WebContainer preview...</span>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-3 bg-zinc-950/80 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
              <span className="font-mono text-[11px] text-zinc-500">
                In-Browser WebContainer Sandbox
              </span>
              <button
                onClick={onClose}
                className="px-4 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white rounded-lg transition font-medium text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IframeModal;