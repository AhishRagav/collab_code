import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axios from "../../config/axios.js";
import FloatingDockDesktop from "../FloatingDockDesktop";
import {
  FolderGit2,
  Plus,
  ArrowRight,
  Code2,
  Users,
  Search,
  Sparkles,
  X,
  Trash2,
  AlertTriangle,
} from "lucide-react";

export const HoverEffect = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const fetchProjects = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      navigate("/login");
      return;
    }
    try {
      const res = await axios.get("/projects/all");
      if (Array.isArray(res.data)) {
        setProjects(res.data);
      }
    } catch (err) {
      console.error("Error fetching projects:", err);
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleDeleteProject = async () => {
    if (!projectToDelete) return;
    setIsDeleting(true);
    setDeleteError("");
    try {
      await axios.delete(`/projects/delete/${projectToDelete._id}`);
      setProjects((prev) => prev.filter((p) => p._id !== projectToDelete._id));
      setProjectToDelete(null);
    } catch (err) {
      console.error("Error deleting project:", err);
      setDeleteError(
        err.response?.data?.message ||
          "Failed to delete project. Please try again."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const fetchprojectdata = async (id) => {
    try {
      const res = await axios.get(`/projects/get-project/${id}`);
      return res.data;
    } catch (err) {
      console.error("Error fetching project data:", err);
      return null;
    }
  };

  const handleProjectClick = async (id) => {
    try {
      const projectData = await fetchprojectdata(id);
      navigate(`/editor?id=${id}`, { state: { projectdata: projectData } });
    } catch (err) {
      console.error("Error navigating to project:", err);
    }
  };

  const filteredProjects = projects.filter(
    (p) =>
      p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-100 font-sans select-none flex flex-col justify-between relative pb-28">
      {/* Top Navbar */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-30 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-200 group-hover:text-white group-hover:border-zinc-700 transition shadow-sm">
              <Code2 size={18} />
            </div>
            <span className="font-extrabold text-white tracking-tight text-base">
              Collab<span className="text-zinc-400 font-semibold">Code</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-zinc-100 text-zinc-950 font-bold text-xs md:text-sm tracking-tight transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <Plus size={16} />
              <span>New Project</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Area */}
      <main className="max-w-6xl mx-auto w-full px-6 py-10 flex-1">
        {/* Header and Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 mb-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-bold text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>{projects.length} Active {projects.length === 1 ? "Workspace" : "Workspaces"}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Projects
            </h1>
            <p className="text-sm text-zinc-400 mt-1 font-normal">
              Manage your real-time collaborative workspaces and sandboxes
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-64">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
            />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/70 border border-zinc-800/90 rounded-xl pl-9 pr-3.5 py-2 text-xs md:text-sm text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-600 transition"
            />
          </div>
        </div>

        {/* Project Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="w-8 h-8 border-2 border-zinc-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((item) => (
              <div
                key={item._id}
                onClick={() => handleProjectClick(item._id)}
                className="group relative flex flex-col justify-between bg-zinc-900/50 hover:bg-zinc-900/90 border border-zinc-800/80 hover:border-zinc-700/80 rounded-2xl p-6 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl hover:shadow-black/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center text-zinc-300 group-hover:text-white transition">
                      <FolderGit2 size={18} />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteError("");
                          setProjectToDelete(item);
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-150"
                        title="Delete project"
                        aria-label={`Delete ${item.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                      <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400 font-bold group-hover:text-white transition">
                        <span>Open</span>
                        <ArrowRight
                          size={13}
                          className="group-hover:translate-x-0.5 transition-transform"
                        />
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-white tracking-tight mb-2">
                    {item.name}
                  </h3>

                  <p className="text-xs md:text-sm text-zinc-400 line-clamp-2 leading-relaxed font-normal">
                    {item.description || "No description provided."}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-5 mt-5 border-t border-zinc-800/60 text-xs font-semibold text-zinc-400">
                  <Users size={14} className="text-zinc-500" />
                  <span>
                    {item.users?.length || 1}{" "}
                    {item.users?.length === 1 ? "collaborator" : "collaborators"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-zinc-900/30 border border-zinc-800/60 rounded-2xl p-10">
            <div className="w-12 h-12 rounded-2xl bg-zinc-800/60 border border-zinc-700/60 flex items-center justify-center text-zinc-400 mx-auto mb-4">
              <Sparkles size={22} />
            </div>
            <h3 className="text-lg font-semibold text-white tracking-tight">
              {searchQuery ? "No projects match your search" : "No projects yet"}
            </h3>
            <p className="text-sm text-zinc-400 max-w-sm mx-auto mt-1 mb-6">
              {searchQuery
                ? "Try searching with a different keyword."
                : "Create your first collaborative workspace to start writing code together."}
            </p>
            {!searchQuery && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-medium text-sm transition cursor-pointer"
              >
                <Plus size={16} />
                <span>Create a Project</span>
              </button>
            )}
          </div>
        )}
      </main>

      {/* Floating Bottom Dock */}
      <FloatingDockDesktop
        visibleItems={{
          login: true,
          signup: true,
          home: true,
          docs: true,
          team: true,
          projects: true,
        }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40"
      />

      {/* Delete Project Confirmation Modal */}
      <AnimatePresence>
        {projectToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isDeleting && setProjectToDelete(null)}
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
                  <p className="text-xs text-zinc-400">This action is permanent and cannot be undone</p>
                </div>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-white underline decoration-rose-500/40 underline-offset-2">
                  {projectToDelete.name}
                </span>
                ? All files, configurations, and chat history associated with this workspace will be deleted.
              </p>

              {deleteError && (
                <div className="p-3 mb-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium">
                  {deleteError}
                </div>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800/80">
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => setProjectToDelete(null)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 transition disabled:opacity-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={handleDeleteProject}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/20 transition active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  {isDeleting ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Deleting...</span>
                    </>
                  ) : (
                    <>
                      <Trash2 size={14} />
                      <span>Delete Project</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Minimalist Create Project Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-300">
                    <FolderGit2 size={16} />
                  </div>
                  <h3 className="font-semibold text-white tracking-tight text-base">
                    Create New Project
                  </h3>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition"
                >
                  <X size={18} />
                </button>
              </div>

              <ProjectFormModal
                fetchProjects={fetchProjects}
                onClose={() => setIsModalOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProjectFormModal = ({ fetchProjects, onClose }) => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Project name is required.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setError("You must be logged in to create a project.");
      setTimeout(() => navigate("/login"), 1200);
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const res = await axios.post("/projects/create", {
        name: name.trim(),
        description: description.trim(),
      });

      const createdProject = res.data?.project;
      await fetchProjects();
      onClose();

      // Navigate directly into newly created project editor workspace
      if (createdProject?._id) {
        navigate(`/editor?id=${createdProject._id}`, {
          state: { projectdata: createdProject },
        });
      }
    } catch (err) {
      console.error("Error creating project:", err);
      if (err.response?.status === 401) {
        setError("Your session expired. Please log in again.");
        setTimeout(() => navigate("/login"), 1200);
        return;
      }
      const errMsg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        (Array.isArray(err.response?.data?.errors)
          ? err.response.data.errors.map((e) => e.msg).join(", ")
          : "Failed to create project. Please try again.");
      setError(errMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-4">
      <div>
        <label
          htmlFor="projectName"
          className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2"
        >
          Project Name
        </label>
        <input
          id="projectName"
          type="text"
          placeholder="e.g. real-time-chat-app"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition font-normal"
          required
        />
      </div>

      <div>
        <label
          htmlFor="projectDescription"
          className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2"
        >
          Description <span className="text-zinc-500 text-[11px] font-normal normal-case">(optional)</span>
        </label>
        <textarea
          id="projectDescription"
          rows={3}
          placeholder="Brief summary of what this workspace is for..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition resize-none font-normal"
        />
      </div>

      {error && (
        <div className="p-3 text-xs font-semibold text-red-300 bg-red-950/40 border border-red-800/60 rounded-xl text-center">
          {error}
        </div>
      )}

      <div className="flex items-center justify-end gap-2.5 pt-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white rounded-xl hover:bg-zinc-800 transition cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-5 py-2.5 text-xs font-bold bg-white hover:bg-zinc-100 text-zinc-950 rounded-xl transition shadow-md shadow-white/10 active:scale-95 disabled:opacity-50 cursor-pointer"
        >
          {isSubmitting ? "Creating..." : "Create Project"}
        </button>
      </div>
    </form>
  );
};

export default HoverEffect;
