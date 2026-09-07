import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TbX } from "react-icons/tb";
import { Users, Check } from "lucide-react";

const UserSelectionModal = ({
  isOpen,
  onClose,
  users,
  selectedUsers,
  setSelectedUsers,
}) => {
  if (!isOpen) return null;

  const toggleUserSelection = (userId) => {
    setSelectedUsers((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.2 } }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        onClick={onClose}
      >
        <motion.div
          className="bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-2xl shadow-2xl w-full max-w-md p-6 relative"
          initial={{ scale: 0.95, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0, transition: { duration: 0.2 } }}
          exit={{ scale: 0.95, opacity: 0, y: 10, transition: { duration: 0.2 } }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-300">
                <Users size={16} />
              </div>
              <h3 className="font-semibold text-white tracking-tight text-base">
                Add Collaborators
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition"
            >
              <TbX size={18} />
            </button>
          </div>

          <div className="max-h-64 overflow-y-auto my-4 space-y-2 pr-1">
            {users.length > 0 ? (
              users.map((u) => {
                const isSelected = selectedUsers.includes(u._id);
                return (
                  <div
                    key={u._id}
                    className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition border ${
                      isSelected
                        ? "bg-zinc-800/90 border-zinc-600 text-white"
                        : "bg-zinc-950/60 border-zinc-800/80 hover:bg-zinc-850 text-zinc-300"
                    }`}
                    onClick={() => toggleUserSelection(u._id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-semibold text-zinc-200">
                        {u.firstname?.[0] || u.email?.[0] || "U"}
                      </div>
                      <div>
                        <p className="font-medium text-sm text-zinc-100">
                          {u.firstname} {u.lastname || ""}
                        </p>
                        <p className="text-xs text-zinc-400 truncate max-w-[200px]">
                          {u.email}
                        </p>
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                        isSelected
                          ? "bg-zinc-100 border-zinc-100 text-zinc-950"
                          : "border-zinc-700 bg-zinc-900"
                      }`}
                    >
                      {isSelected && <Check size={13} strokeWidth={3} />}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-8 text-xs text-zinc-500">
                No other registered users available to add.
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-medium text-xs sm:text-sm transition shadow-md shadow-white/5 active:scale-[0.99]"
          >
            Done ({selectedUsers.length} selected)
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default UserSelectionModal;
