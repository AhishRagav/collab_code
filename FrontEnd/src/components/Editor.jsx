import React, { useState, useEffect, useRef, useContext, useCallback } from "react";
import { useLocation, useParams, Link, useNavigate } from "react-router-dom";
import { TbUsers, TbUsersPlus, TbX } from "react-icons/tb";
import { motion, AnimatePresence } from "framer-motion";
import axios from "../config/axios.js";
import UserSelectionModal from "./modals/UserSelectionModal.jsx";
import IframeModal from "./modals/IframeModal.jsx";
import { receiveMessage, sendMessage, initializeSocket } from "@/config/socket.js";
import { UserContext } from "@/context/Usercontext.jsx";
import Message from "./Message.jsx";
import { getWebContainer } from "@/config/webcontainer.js";
import FileExplorer, { flattenFileTree, unflattenToWebContainerTree } from "./FileExplorer.jsx";
import {
  ArrowLeft,
  Play,
  FileCode2,
  FolderOpen,
  Send,
  Sparkles,
  Plus,
  Trash2,
  Save,
  Check,
  X,
  FilePlus,
  AlertTriangle,
} from "lucide-react";

// Sidebar Component for Project Members
const Sidebar = ({ open, setOpen, children }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: "-100%", opacity: 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="absolute left-0 top-0 h-full w-[360px] bg-zinc-900/95 border-r border-zinc-800 backdrop-blur-xl z-30 shadow-2xl flex flex-col"
      >
        <div className="flex justify-between items-center px-5 py-4 border-b border-zinc-800">
          <span className="font-semibold text-white text-sm">Project Collaborators</span>
          <button
            onClick={() => setOpen(false)}
            className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition"
          >
            <TbX size={18} />
          </button>
        </div>
        <div className="p-5 flex-1 overflow-y-auto">{children}</div>
      </motion.div>
    )}
  </AnimatePresence>
);

const Editor = () => {
  const location = useLocation();
  const params = useParams();
  const navigate = useNavigate();
  const [projectData, setProjectData] = useState(location?.state?.projectdata || null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeletingProject, setIsDeletingProject] = useState(false);
  const [users, setUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState("");
  const { user } = useContext(UserContext);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);
  const [webContainer, setWebContainer] = useState(null);

  const [fileTree, setFileTree] = useState(
    location?.state?.fileTree ? flattenFileTree(location.state.fileTree) : {}
  );
  const [openFiles, setOpenFiles] = useState([]);
  const [currentFile, setCurrentFile] = useState(null);
  const [iframeUrl, setIframeUrl] = useState(null);
  const [isIframeModalOpen, setIsIframeModalOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  const codeEditorRef = useRef(null);

  const fileTreeRef = useRef(fileTree);

  useEffect(() => {
    fileTreeRef.current = fileTree;
  }, [fileTree]);

  useEffect(() => {
    if (projectData) return;

    let id = params.projectId;
    if (!id) {
      const search = new URLSearchParams(location.search);
      id = search.get("id") || search.get("projectId");
    }
    if (!id) {
      const parts = location.pathname.split("/");
      if (parts.length > 2 && parts[2]) id = parts[2];
    }

    if (id) {
      axios
        .get(`/projects/get-project/${id}`)
        .then((res) => {
          setProjectData(res.data);
          if (res.data?.fileTree) {
            const flat = flattenFileTree(res.data.fileTree);
            setFileTree(flat);
            fileTreeRef.current = flat;
          }
        })
        .catch((err) => console.log(err));
    }
  }, [location, params, projectData]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const getChats = () => {
    if (!projectData?._id) return;
    axios
      .post("/chats/get-chat", { projectid: projectData._id })
      .then((res) => {
        if (Array.isArray(res.data)) {
          setMessages(res.data);
        }
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    if (!projectData?._id) return;
    const fetchProjectFileTree = async () => {
      try {
        const res = await axios.get(`/projects/get-project/${projectData._id}`);
        if (res.data?.fileTree) {
          const flat = flattenFileTree(res.data.fileTree);
          setFileTree(flat);
          fileTreeRef.current = flat;
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchProjectFileTree();

    const handleBeforeUnload = () => {
      axios
        .put(`/projects/update-filetree/${projectData._id}`, { fileTree: fileTreeRef.current })
        .catch((err) => console.log(err));
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      handleBeforeUnload();
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [projectData?._id]);

  const fetchUsersNotInProject = useCallback(() => {
    if (!projectData?._id) return;
    axios
      .get(`/users/usersnotinproject/${projectData._id}`)
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  }, [projectData?._id]);

  useEffect(() => {
    if (!projectData?._id) return;
    initializeSocket({ projectId: projectData._id });
    if (!webContainer) {
      getWebContainer().then((container) => {
        setWebContainer(container);
        console.log("WebContainer initialized:", container);
      });
    }
    scrollToBottom();
    getChats();
    fetchUsersNotInProject();

    receiveMessage("project-message", (data) => {
      if (!data) return;
      let parsed = null;
      if (typeof data.message === "string") {
        try {
          parsed = JSON.parse(data.message);
        } catch {
          parsed = null;
        }
      } else if (typeof data.message === "object") {
        parsed = data.message;
      }

      if (parsed && typeof parsed === "object") {
        if (parsed.fileTree) {
          const flat = flattenFileTree(parsed.fileTree);
          try {
            const nested = unflattenToWebContainerTree(flat);
            webContainer?.mount(nested);
          } catch (mountErr) {
            console.warn("WebContainer mount warning:", mountErr);
          }
          setFileTree(flat);
          fileTreeRef.current = flat;
        }
      }
      getChats();
    });
  }, [projectData?._id, fetchUsersNotInProject]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (iframeUrl) {
      setIsIframeModalOpen(true);
    }
  }, [iframeUrl]);

  const handleUserSelection = () => {
    if (!projectData?._id) return;
    setIsModalOpen(false);
    if (selectedUsers.length === 0) return;

    axios
      .put("/projects/add-user", {
        projectid: projectData._id,
        users: selectedUsers,
      })
      .then(() => {
        axios.get(`/projects/get-project/${projectData._id}`).then((res) => {
          setProjectData(res.data);
        });
        fetchUsersNotInProject();
        setSelectedUsers([]);
      })
      .catch((err) => console.log(err));
  };

  const handleSendMessage = (e) => {
    if (e) e.preventDefault();
    if (!projectData?._id) return;
    if (message.trim()) {
      const newMessage = {
        project: projectData._id,
        message: message.trim(),
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      axios
        .post("/chats/add-chat", newMessage)
        .then(() => {
          axios
            .post("/chats/get-chat", { projectid: projectData._id })
            .then((res) => {
              setMessages(res.data);
              sendMessage("project-message", newMessage);
            })
            .catch((err) => console.log(err));
        })
        .catch((err) => console.log(err));
      setMessage("");
    }
  };

  const handleDeleteMessage = (messageId) => {
    axios
      .delete("/chats/delete-chat", { data: { id: messageId } })
      .then(() => {
        getChats();
      })
      .catch((err) => console.log(err));
  };

  const handleEditMessage = (messageId, newContent) => {
    axios
      .put("/chats/edit-chat", { id: messageId, message: newContent })
      .then(() => {
        getChats();
      })
      .catch((err) => console.log(err));
  };

  const handleFileSelect = (fileName) => {
    if (!openFiles.includes(fileName)) {
      setOpenFiles((prev) => [...prev, fileName]);
    }
    setCurrentFile(fileName);
  };

  const handleDeleteFileTab = (fileName) => {
    const idx = openFiles.indexOf(fileName);
    if (idx !== -1) {
      setOpenFiles((prev) => prev.filter((f) => f !== fileName));
      if (openFiles.length > 1) {
        const nextFileIdx = idx === openFiles.length - 1 ? idx - 1 : idx;
        setCurrentFile(openFiles[nextFileIdx]);
      } else {
        setCurrentFile(null);
      }
    }
  };

  const handleRenameFile = useCallback((oldPath, newPath) => {
    setOpenFiles((prev) => prev.map((f) => (f === oldPath ? newPath : f)));
    setCurrentFile((prev) => (prev === oldPath ? newPath : prev));
  }, []);

  const handleBatchRenameFiles = useCallback((renameMap) => {
    setOpenFiles((prev) =>
      prev.map((f) => (renameMap[f] ? renameMap[f] : f))
    );
    setCurrentFile((prev) => (renameMap[prev] ? renameMap[prev] : prev));
  }, []);

  const saveProjectFileTree = useCallback(
    async (updatedTree) => {
      if (!projectData?._id) return;
      try {
        setSaveStatus("saving");
        const flat = flattenFileTree(updatedTree);
        fileTreeRef.current = flat;
        await axios.put(`/projects/update-filetree/${projectData._id}`, { fileTree: flat });
        if (webContainer) {
          try {
            const nested = unflattenToWebContainerTree(flat);
            await webContainer.mount(nested);
          } catch (mountErr) {
            console.warn("WebContainer mount warning:", mountErr);
          }
        }
        sendMessage("project-message", {
          project: projectData._id,
          message: JSON.stringify({ fileTree: flat }),
        });
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus(null), 2000);
      } catch (err) {
        console.error("Failed to save file tree:", err);
        setSaveStatus(null);
      }
    },
    [projectData?._id, webContainer]
  );

  const handleUpdateFileTree = useCallback(
    (newTree) => {
      const flat = flattenFileTree(newTree);
      setFileTree(flat);
      saveProjectFileTree(flat);
    },
    [saveProjectFileTree]
  );

  const handleManualSave = useCallback(() => {
    if (!currentFile) return;
    const currentCode = codeEditorRef.current
      ? codeEditorRef.current.innerText
      : (fileTree[currentFile]?.file?.contents || "");
    const updated = {
      ...fileTree,
      [currentFile]: {
        file: { contents: currentCode },
      },
    };
    setFileTree(updated);
    saveProjectFileTree(updated);
  }, [currentFile, fileTree, saveProjectFileTree]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        handleManualSave();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleManualSave]);

  const handleFileContentUpdate = useCallback(
    (e) => {
      const updatedContent = e.target.innerText;
      if (currentFile && fileTree[currentFile]?.file?.contents !== updatedContent) {
        const updated = {
          ...fileTree,
          [currentFile]: {
            file: { contents: updatedContent },
          },
        };
        setFileTree(updated);
        saveProjectFileTree(updated);
      }
    },
    [currentFile, fileTree, saveProjectFileTree]
  );

  const handleRunCode = async () => {
    console.log("Running code...");
    const nested = unflattenToWebContainerTree(fileTree);
    await webContainer?.mount(nested);
    const installprocess = await webContainer.spawn("npm", ["install"]);
    installprocess.output.pipeTo(
      new WritableStream({
        write: (chunk) => console.log(chunk),
      })
    );
    const runProcess = await webContainer.spawn("npm", ["start"]);
    runProcess.output.pipeTo(
      new WritableStream({
        write: (chunk) => console.log(chunk),
      })
    );
    webContainer.on("server-ready", (port, url) => {
      setIframeUrl(url);
      console.log(`Server ready at ${url}, port: ${port}`);
    });
  };

  if (!projectData) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-950 text-white font-sans">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-zinc-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-zinc-400 text-sm">Loading workspace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="font-sans flex h-screen p-3 gap-3 w-full bg-zinc-950 text-zinc-100 select-none overflow-hidden relative">
      {/* Left Sidebar - Chat & Collaborators */}
      <div className="w-[340px] lg:w-[380px] bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-xl h-full rounded-2xl flex flex-col overflow-hidden shadow-2xl relative">
        {/* Top Header */}
        <div className="px-4 py-3 bg-zinc-900/80 border-b border-zinc-800/80 flex justify-between items-center">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              to="/projects"
              className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
              title="Back to Projects"
            >
              <ArrowLeft size={16} />
            </Link>
            <span className="text-sm font-bold text-white tracking-tight truncate">
              {projectData?.name || "Workspace"}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-1.5 rounded-lg bg-zinc-800/70 hover:bg-zinc-700/80 text-zinc-300 hover:text-white transition"
              title="View Collaborators"
            >
              <TbUsers size={16} />
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="p-1.5 rounded-lg bg-zinc-800/70 hover:bg-zinc-700/80 text-zinc-300 hover:text-white transition"
              title="Add Collaborator"
            >
              <TbUsersPlus size={16} />
            </button>
          </div>

          <Sidebar open={sidebarOpen} setOpen={setSidebarOpen}>
            <div className="space-y-3">
              {projectData?.users?.map((member, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-2.5 bg-zinc-950/40 border border-zinc-800/60 rounded-xl"
                >
                  <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-xs font-semibold text-zinc-200">
                    {member?.firstname?.[0] || member?.email?.[0] || "U"}
                  </div>
                  <div>
                    <div className="text-xs font-medium text-zinc-200">
                      {member?.firstname || member?.email || "Collaborator"}
                    </div>
                    <div className="text-[10px] text-zinc-500">
                      {index === 0 ? "Project Owner" : "Member"}
                    </div>
                  </div>
                </div>
              ))}

              <div className="pt-6 mt-6 border-t border-zinc-800">
                <div className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-2.5">
                  Danger Zone
                </div>
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(true)}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:text-white hover:bg-rose-600/90 border border-rose-500/30 transition cursor-pointer active:scale-95"
                >
                  <Trash2 size={14} />
                  <span>Delete Project</span>
                </button>
              </div>
            </div>
          </Sidebar>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-3 overflow-y-auto space-y-2 custom-scrollbar">
          {messages.length > 0 ? (
            messages.map((msg) => (
              <Message
                key={msg._id}
                message={msg}
                sender={msg.email}
                content={msg.message}
                timestamp={msg.createdAt}
                userEmail={user?.email}
                openMenuId={openMenuId}
                setOpenMenuId={setOpenMenuId}
                onDelete={handleDeleteMessage}
                onEdit={handleEditMessage}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center p-6 text-zinc-500">
              <Sparkles size={24} className="mb-2 opacity-50" />
              <p className="text-xs font-medium text-zinc-400">No messages in this workspace yet.</p>
              <p className="text-[11px] text-zinc-500 mt-1 max-w-[260px] font-normal">
                Chat with collaborators or type{" "}
                <button
                  type="button"
                  onClick={() => setMessage("@ai create a simple express server with index.js and package.json")}
                  className="text-zinc-200 hover:text-white underline font-mono font-bold text-[11px] cursor-pointer"
                  title="Click to try example prompt"
                >
                  @ai &lt;prompt&gt;
                </button>{" "}
                to generate files & code.
              </p>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input Bar */}
        <form
          onSubmit={handleSendMessage}
          className="p-3 bg-zinc-900/80 border-t border-zinc-800/80 flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Type a message or @ai to generate code..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-600 transition font-normal"
          />
          <button
            type="submit"
            className="p-2 rounded-xl bg-white hover:bg-zinc-100 text-zinc-950 transition active:scale-95 cursor-pointer shadow-sm"
            title="Send"
          >
            <Send size={14} />
          </button>
        </form>
      </div>

      {/* Center + Right: File Explorer & Code Editor */}
      <div className="flex-1 flex h-full gap-3 min-w-0">
        {/* File Explorer Sidebar */}
        <FileExplorer
          fileTree={fileTree}
          currentFile={currentFile}
          onSelectFile={handleFileSelect}
          onUpdateFileTree={handleUpdateFileTree}
          onDeleteFileTab={handleDeleteFileTab}
          onRenameFile={handleRenameFile}
          onBatchRenameFiles={handleBatchRenameFiles}
        />

        {/* Code Editor Surface */}
        <div className="flex-1 flex flex-col h-full bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-xl rounded-2xl overflow-hidden shadow-2xl min-w-0">
          {/* Editor Header: Tabs & Actions */}
          <div className="h-12 bg-zinc-950/80 border-b border-zinc-800/80 px-3 flex items-center justify-between gap-3">
            {/* Open Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar flex-1">
              {openFiles.map((file, index) => (
                <div
                  key={index}
                  onClick={() => setCurrentFile(file)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer transition ${
                    currentFile === file
                      ? "bg-zinc-800 text-white font-bold border border-zinc-700 shadow-sm"
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 font-medium"
                  }`}
                >
                  <span>{file}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteFileTab(file);
                    }}
                    className="text-zinc-500 hover:text-red-400 transition"
                  >
                    <TbX size={13} />
                  </button>
                </div>
              ))}
            </div>

            {/* Save & Run Action Buttons */}
            <div className="flex items-center gap-2 shrink-0">
              {saveStatus && (
                <span className="text-[11px] font-mono font-semibold text-zinc-400 flex items-center gap-1">
                  {saveStatus === "saving" ? (
                    "Saving..."
                  ) : (
                    <>
                      <Check size={12} className="text-emerald-400" /> Saved
                    </>
                  )}
                </span>
              )}
              {currentFile && (
                <button
                  onClick={handleManualSave}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg text-xs font-bold transition border border-zinc-700/60 active:scale-95 cursor-pointer"
                  title="Save file (Ctrl+S)"
                >
                  <Save size={13} />
                  <span>Save</span>
                </button>
              )}
              <button
                onClick={handleRunCode}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold tracking-tight transition shadow-md shadow-emerald-950/40 active:scale-95 cursor-pointer"
                title="Run project (npm start)"
              >
                <Play size={13} fill="currentColor" />
                <span>Run</span>
              </button>
            </div>
          </div>

          {/* Editable Code Buffer */}
          <div className="flex-1 bg-zinc-950/90 p-4 overflow-auto custom-scrollbar">
            {currentFile ? (
              <pre className="w-full h-full m-0">
                <code
                  ref={codeEditorRef}
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={handleFileContentUpdate}
                  className="font-mono text-xs leading-relaxed block w-full h-full outline-none text-zinc-200"
                  style={{ whiteSpace: "pre-wrap" }}
                >
                  {fileTree[currentFile]?.file?.contents || "// Start typing code..."}
                </code>
              </pre>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-zinc-600 gap-2 font-mono text-xs">
                <FileCode2 size={32} className="opacity-40" />
                <span>Select a file from the explorer to view & edit</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* User Selection Modal */}
      <UserSelectionModal
        isOpen={isModalOpen}
        onClose={handleUserSelection}
        users={users}
        selectedUsers={selectedUsers}
        setSelectedUsers={setSelectedUsers}
      />

      {/* Iframe Modal for WebContainer preview */}
      <IframeModal
        isOpen={isIframeModalOpen}
        onClose={() => setIsIframeModalOpen(false)}
        iframeUrl={iframeUrl}
        onUrlChange={(url) => setIframeUrl(url)}
      />

      {/* Delete Project Confirmation Modal in Editor */}
      <AnimatePresence>
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isDeletingProject && setShowDeleteModal(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md rounded-2xl bg-zinc-900 border border-zinc-800 p-6 shadow-2xl z-10 text-left"
            >
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 shrink-0">
                  <AlertTriangle size={20} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">Delete Project</h3>
                  <p className="text-xs text-zinc-400">This workspace will be permanently deleted</p>
                </div>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                Are you sure you want to delete <span className="font-semibold text-white">"{projectData?.name}"</span>? All files, in-browser execution containers, and chat history will be removed.
              </p>
              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800/80">
                <button
                  type="button"
                  disabled={isDeletingProject}
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 transition disabled:opacity-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isDeletingProject}
                  onClick={async () => {
                    if (!projectData?._id) return;
                    setIsDeletingProject(true);
                    try {
                      await axios.delete(`/projects/delete/${projectData._id}`);
                      navigate("/projects");
                    } catch (err) {
                      console.error("Failed to delete project:", err);
                      alert(err.response?.data?.message || "Failed to delete project");
                      setIsDeletingProject(false);
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/20 transition active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  {isDeletingProject ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Deleting...</span>
                    </>
                  ) : (
                    <>
                      <Trash2 size={14} />
                      <span>Delete Workspace</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sleek Custom Scrollbar */}
      <style jsx="true">{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: rgba(63, 63, 70, 0.4);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: rgba(82, 82, 91, 0.6);
        }
      `}</style>
    </div>
  );
};

export default Editor;