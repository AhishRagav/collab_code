import React, { useState, useRef, useMemo } from "react";
import {
  FolderOpen,
  Folder,
  FolderPlus,
  FilePlus,
  ChevronRight,
  ChevronDown,
  Search,
  Plus,
  Trash2,
  Check,
  X,
  FileCode2,
  FileText,
  FileJson,
  Upload,
} from "lucide-react";

/**
 * Normalizes any nested or flat fileTree object into a flat map:
 * { "src/App.jsx": { file: { contents: "..." } }, ... }
 */
export function flattenFileTree(tree, prefix = "") {
  let result = {};
  if (!tree || typeof tree !== "object") return result;

  for (const [key, value] of Object.entries(tree)) {
    const currentPath = prefix ? `${prefix}/${key}` : key;
    if (value && typeof value === "object") {
      if (value.directory) {
        Object.assign(result, flattenFileTree(value.directory, currentPath));
      } else if (value.file) {
        result[currentPath] = value;
      } else if (typeof value.contents === "string") {
        result[currentPath] = { file: { contents: value.contents } };
      } else {
        Object.assign(result, flattenFileTree(value, currentPath));
      }
    }
  }
  return result;
}

/**
 * Converts a flat file map into a nested WebContainer-compatible FileSystemTree
 */
export function unflattenToWebContainerTree(flatFiles) {
  const root = {};
  for (const [path, node] of Object.entries(flatFiles || {})) {
    const cleanPath = path.replace(/\\/g, "/").replace(/^\/+/, "");
    const parts = cleanPath.split("/").filter(Boolean);
    if (parts.length === 0) continue;

    let current = root;
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i];
      if (!current[part] || !current[part].directory) {
        current[part] = { directory: {} };
      }
      current = current[part].directory;
    }
    const fileName = parts[parts.length - 1];
    current[fileName] = node?.file
      ? node
      : { file: { contents: node?.contents || "" } };
  }
  return root;
}

/**
 * Returns a styled Lucide icon based on the file extension
 */
export const getFileIcon = (fileName) => {
  const ext = fileName.split(".").pop().toLowerCase();
  switch (ext) {
    case "js":
    case "mjs":
    case "cjs":
      return <FileCode2 size={13} className="text-amber-400 shrink-0" />;
    case "jsx":
    case "tsx":
    case "ts":
      return <FileCode2 size={13} className="text-cyan-400 shrink-0" />;
    case "html":
      return <FileCode2 size={13} className="text-orange-400 shrink-0" />;
    case "css":
    case "scss":
    case "less":
      return <FileCode2 size={13} className="text-sky-400 shrink-0" />;
    case "json":
      return <FileJson size={13} className="text-emerald-400 shrink-0" />;
    case "md":
    case "txt":
      return <FileText size={13} className="text-zinc-400 shrink-0" />;
    case "py":
      return <FileCode2 size={13} className="text-blue-400 shrink-0" />;
    default:
      return <FileCode2 size={13} className="text-zinc-400 shrink-0" />;
  }
};

/**
 * Recursive Tree Node Component
 */
const FileTreeNode = ({
  node,
  depth = 0,
  currentFile,
  onSelectFile,
  onDeleteFile,
  onDeleteFolder,
  onNewFileInFolder,
  onNewFolderInFolder,
  expandedFolders,
  toggleFolder,
}) => {
  if (node.isFolder) {
    const isExpanded = expandedFolders[node.path] !== false; // expanded by default
    const childrenKeys = Object.keys(node.children).sort((a, b) => {
      const aIsFolder = node.children[a].isFolder;
      const bIsFolder = node.children[b].isFolder;
      if (aIsFolder && !bIsFolder) return -1;
      if (!aIsFolder && bIsFolder) return 1;
      return a.localeCompare(b);
    });

    return (
      <div className="select-none">
        <div
          onClick={() => toggleFolder(node.path)}
          className="group flex items-center justify-between px-2 py-1.5 rounded-lg text-xs font-mono transition text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 cursor-pointer"
          style={{ paddingLeft: `${Math.max(depth * 10 + 6, 6)}px` }}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            {isExpanded ? (
              <ChevronDown size={12} className="text-zinc-500 shrink-0" />
            ) : (
              <ChevronRight size={12} className="text-zinc-500 shrink-0" />
            )}
            {isExpanded ? (
              <FolderOpen size={13} className="text-amber-400/90 shrink-0" />
            ) : (
              <Folder size={13} className="text-amber-400/90 shrink-0" />
            )}
            <span className="truncate font-semibold text-zinc-200">{node.name}</span>
          </div>

          <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition shrink-0">
            {/* New File inside this folder */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNewFileInFolder(node.path);
              }}
              className="p-1 text-zinc-400 hover:text-white rounded hover:bg-zinc-700/60 transition cursor-pointer"
              title={`New file in ${node.name}`}
            >
              <FilePlus size={12} />
            </button>
            {/* New Folder inside this folder */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNewFolderInFolder(node.path);
              }}
              className="p-1 text-zinc-400 hover:text-amber-400 rounded hover:bg-zinc-700/60 transition cursor-pointer"
              title={`New folder in ${node.name}`}
            >
              <FolderPlus size={12} />
            </button>
            {/* Delete folder */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteFolder(node.path, e);
              }}
              className="p-1 text-zinc-400 hover:text-rose-400 rounded hover:bg-zinc-700/60 transition cursor-pointer"
              title={`Delete folder "${node.name}"`}
            >
              <Trash2 size={12} />
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="relative border-l border-zinc-800/60 ml-2.5 my-0.5">
            {childrenKeys.map((childKey) => (
              <FileTreeNode
                key={node.children[childKey].path}
                node={node.children[childKey]}
                depth={depth + 1}
                currentFile={currentFile}
                onSelectFile={onSelectFile}
                onDeleteFile={onDeleteFile}
                onDeleteFolder={onDeleteFolder}
                onNewFileInFolder={onNewFileInFolder}
                onNewFolderInFolder={onNewFolderInFolder}
                expandedFolders={expandedFolders}
                toggleFolder={toggleFolder}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // File Node
  const isActive = currentFile === node.path;

  return (
    <div
      onClick={() => onSelectFile(node.path)}
      className={`group flex items-center justify-between px-2 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
        isActive
          ? "bg-zinc-800 text-white font-bold border border-zinc-700 shadow-sm"
          : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 font-medium"
      }`}
      style={{ paddingLeft: `${Math.max(depth * 10 + 6, 6)}px` }}
    >
      <div className="flex items-center gap-1.5 min-w-0">
        {getFileIcon(node.name)}
        <span className="truncate">{node.name}</span>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onDeleteFile(node.path, e);
        }}
        className="opacity-0 group-hover:opacity-100 p-1 text-zinc-500 hover:text-rose-400 rounded transition shrink-0 cursor-pointer"
        title={`Delete ${node.name}`}
      >
        <Trash2 size={11} />
      </button>
    </div>
  );
};

/**
 * Main FileExplorer Component
 */
const FileExplorer = ({
  fileTree = {},
  currentFile = null,
  onSelectFile,
  onUpdateFileTree,
  onDeleteFileTab,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreatingFile, setIsCreatingFile] = useState(false);
  const [newFilePath, setNewFilePath] = useState("");
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [expandedFolders, setExpandedFolders] = useState({});
  const [showUploadMenu, setShowUploadMenu] = useState(false);

  const fileInputRef = useRef(null);
  const folderInputRef = useRef(null);

  // Normalize flat files from whatever tree format is passed
  const flatFiles = useMemo(() => flattenFileTree(fileTree), [fileTree]);
  const fileCount = Object.keys(flatFiles).length;

  // Build hierarchical tree structure for rendering
  const treeRoot = useMemo(() => {
    const root = { name: "", isFolder: true, children: {}, path: "" };
    const paths = Object.keys(flatFiles).sort();
    const query = searchQuery.trim().toLowerCase();

    for (const filePath of paths) {
      if (query && !filePath.toLowerCase().includes(query)) {
        continue;
      }

      const clean = filePath.replace(/\\/g, "/").replace(/^\/+/, "");
      const parts = clean.split("/").filter(Boolean);
      let current = root;
      let currentPath = "";

      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        currentPath = currentPath ? `${currentPath}/${part}` : part;
        const isFile = i === parts.length - 1;

        if (isFile) {
          if (part === ".gitkeep") continue;
          current.children[part] = {
            name: part,
            path: currentPath,
            isFile: true,
            contents: flatFiles[filePath]?.file?.contents || "",
          };
        } else {
          if (!current.children[part]) {
            current.children[part] = {
              name: part,
              path: currentPath,
              isFolder: true,
              children: {},
            };
          }
          current = current.children[part];
        }
      }
    }
    return root;
  }, [flatFiles, searchQuery]);

  // Toggle single folder
  const toggleFolder = (folderPath) => {
    setExpandedFolders((prev) => ({
      ...prev,
      [folderPath]: prev[folderPath] === false ? true : false,
    }));
  };

  // Collapse / Expand All
  const toggleExpandAll = () => {
    const allExpanded = Object.values(expandedFolders).every((v) => v !== false);
    if (allExpanded && Object.keys(expandedFolders).length > 0) {
      const collapsed = {};
      const gatherPaths = (node) => {
        if (node.isFolder && node.path) collapsed[node.path] = false;
        Object.values(node.children || {}).forEach(gatherPaths);
      };
      gatherPaths(treeRoot);
      setExpandedFolders(collapsed);
    } else {
      setExpandedFolders({});
    }
  };

  // Upload file or folder via native inputs
  const handleFileInputChange = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    let newFiles = {};
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const path = (file.webkitRelativePath || file.name).replace(/\\/g, "/");
      try {
        const text = await file.text();
        newFiles[path] = { file: { contents: text } };
      } catch (err) {
        console.warn("Could not read file:", file.name, err);
      }
    }

    if (Object.keys(newFiles).length > 0) {
      const updated = { ...flatFiles, ...newFiles };
      onUpdateFileTree(updated);
      const firstKey = Object.keys(newFiles)[0];
      if (firstKey && onSelectFile) onSelectFile(firstKey);
    }
    e.target.value = "";
    setShowUploadMenu(false);
  };

  // Create New File
  const handleCreateFileSubmit = (e) => {
    if (e) e.preventDefault();
    const cleanPath = newFilePath.trim().replace(/\\/g, "/").replace(/^\/+/, "");
    if (!cleanPath) {
      setIsCreatingFile(false);
      return;
    }

    if (flatFiles[cleanPath]) {
      alert(`A file "${cleanPath}" already exists.`);
      return;
    }

    const defaultContent = cleanPath.endsWith(".html")
      ? `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>${cleanPath}</title>\n</head>\n<body>\n  <h1>${cleanPath}</h1>\n</body>\n</html>\n`
      : cleanPath.endsWith(".json")
      ? `{\n  \n}\n`
      : cleanPath.endsWith(".css")
      ? `/* ${cleanPath} */\n`
      : `// ${cleanPath}\n`;

    const updated = {
      ...flatFiles,
      [cleanPath]: { file: { contents: defaultContent } },
    };

    // If parent directory had a .gitkeep placeholder, remove it
    const dir = cleanPath.split("/").slice(0, -1).join("/");
    if (dir && updated[`${dir}/.gitkeep`]) {
      delete updated[`${dir}/.gitkeep`];
    }

    onUpdateFileTree(updated);
    if (onSelectFile) onSelectFile(cleanPath);

    // Expand all ancestor directories
    if (dir) {
      const parts = dir.split("/").filter(Boolean);
      const expandUpdates = {};
      let cur = "";
      for (const p of parts) {
        cur = cur ? `${cur}/${p}` : p;
        expandUpdates[cur] = true;
      }
      setExpandedFolders((prev) => ({ ...prev, ...expandUpdates }));
    }

    setNewFilePath("");
    setIsCreatingFile(false);
  };

  // Create New Folder
  const handleCreateFolderSubmit = (e) => {
    if (e) e.preventDefault();
    const cleanDir = newFolderName.trim().replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
    if (!cleanDir) {
      setIsCreatingFolder(false);
      return;
    }

    const placeholderPath = `${cleanDir}/.gitkeep`;
    const updated = {
      ...flatFiles,
      [placeholderPath]: { file: { contents: "" } },
    };

    onUpdateFileTree(updated);

    // Expand newly created folder and all ancestors
    const parts = cleanDir.split("/").filter(Boolean);
    const expandUpdates = {};
    let cur = "";
    for (const p of parts) {
      cur = cur ? `${cur}/${p}` : p;
      expandUpdates[cur] = true;
    }
    setExpandedFolders((prev) => ({ ...prev, ...expandUpdates }));

    setNewFolderName("");
    setIsCreatingFolder(false);
  };

  // Delete single file
  const handleDeleteFile = (filePath, e) => {
    if (e) e.stopPropagation();
    if (!window.confirm(`Delete "${filePath}"?`)) return;

    const updated = { ...flatFiles };
    delete updated[filePath];
    onUpdateFileTree(updated);
    if (onDeleteFileTab) onDeleteFileTab(filePath);
  };

  // Delete entire folder
  const handleDeleteFolder = (folderPath, e) => {
    if (e) e.stopPropagation();
    if (!window.confirm(`Delete folder "${folderPath}" and all its contents?`)) return;

    const updated = { ...flatFiles };
    const prefix = folderPath.endsWith("/") ? folderPath : `${folderPath}/`;

    for (const path of Object.keys(updated)) {
      if (path === folderPath || path.startsWith(prefix)) {
        delete updated[path];
        if (onDeleteFileTab) onDeleteFileTab(path);
      }
    }

    onUpdateFileTree(updated);
  };

  // Open "new file" prefilled with folder prefix
  const handleNewFileInFolder = (folderPath) => {
    setNewFilePath(`${folderPath}/`);
    setIsCreatingFile(true);
    setIsCreatingFolder(false);
    setExpandedFolders((prev) => ({ ...prev, [folderPath]: true }));
  };

  // Open "new folder" prefilled with folder prefix
  const handleNewFolderInFolder = (folderPath) => {
    setNewFolderName(`${folderPath}/`);
    setIsCreatingFolder(true);
    setIsCreatingFile(false);
    setExpandedFolders((prev) => ({ ...prev, [folderPath]: true }));
  };

  const hasChildren = Object.keys(treeRoot.children).length > 0;

  return (
    <div className="w-60 lg:w-64 bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-xl h-full rounded-2xl p-3 flex flex-col shadow-xl relative overflow-hidden select-none">
      {/* Hidden File / Folder Inputs */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInputChange}
        multiple
        className="hidden"
      />
      <input
        type="file"
        ref={folderInputRef}
        onChange={handleFileInputChange}
        webkitdirectory=""
        directory=""
        multiple
        className="hidden"
      />

      {/* Header with Title, Count & Action Buttons */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800/80 text-zinc-400">
        <div className="flex items-center gap-2">
          <FolderOpen size={15} className="text-zinc-300" />
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-100">
            Files
          </span>
          {fileCount > 0 && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-200 font-mono font-bold">
              {fileCount}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 relative">
          {/* New File at Root */}
          <button
            onClick={() => {
              setIsCreatingFolder(false);
              setNewFilePath("");
              setIsCreatingFile((prev) => !prev);
            }}
            className="p-1 rounded-md hover:bg-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
            title="New File"
          >
            <FilePlus size={14} />
          </button>

          {/* New Folder at Root */}
          <button
            onClick={() => {
              setIsCreatingFile(false);
              setNewFolderName("");
              setIsCreatingFolder((prev) => !prev);
            }}
            className="p-1 rounded-md hover:bg-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
            title="New Folder"
          >
            <FolderPlus size={14} />
          </button>

          {/* Upload Dropdown Trigger */}
          <div className="relative">
            <button
              onClick={() => setShowUploadMenu((prev) => !prev)}
              className="p-1 rounded-md hover:bg-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
              title="Upload files or folder"
            >
              <Upload size={14} />
            </button>

            {showUploadMenu && (
              <div className="absolute right-0 top-7 w-36 bg-zinc-900 border border-zinc-700 rounded-xl shadow-2xl py-1 z-40 text-xs text-zinc-200">
                <button
                  onClick={() => {
                    fileInputRef.current?.click();
                    setShowUploadMenu(false);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-zinc-800 flex items-center gap-2 cursor-pointer"
                >
                  <FileCode2 size={13} className="text-zinc-400" />
                  <span>Upload Files</span>
                </button>
                <button
                  onClick={() => {
                    folderInputRef.current?.click();
                    setShowUploadMenu(false);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-zinc-800 flex items-center gap-2 cursor-pointer"
                >
                  <Folder size={13} className="text-zinc-400" />
                  <span>Upload Folder</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Search Bar (when files exist) */}
      {fileCount > 3 && (
        <div className="mb-2 relative">
          <Search
            size={12}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-500"
          />
          <input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-950/80 border border-zinc-800 rounded-lg pl-7 pr-2 py-1 text-[11px] text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600 transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
            >
              <X size={11} />
            </button>
          )}
        </div>
      )}

      {/* Inline New File Form */}
      {isCreatingFile && (
        <form
          onSubmit={handleCreateFileSubmit}
          className="mb-2 flex items-center gap-1 p-1 bg-zinc-950 border border-zinc-700 rounded-lg shadow-inner"
        >
          <FilePlus size={13} className="text-zinc-500 ml-1 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="src/index.js"
            value={newFilePath}
            onChange={(e) => setNewFilePath(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setIsCreatingFile(false);
                setNewFilePath("");
              }
            }}
            className="w-full bg-transparent text-xs text-zinc-100 font-mono focus:outline-none placeholder:text-zinc-600 px-1"
          />
          <button
            type="submit"
            className="p-1 text-emerald-400 hover:text-emerald-300 transition cursor-pointer"
            title="Create file"
          >
            <Check size={13} />
          </button>
          <button
            type="button"
            onClick={() => {
              setIsCreatingFile(false);
              setNewFilePath("");
            }}
            className="p-1 text-zinc-500 hover:text-zinc-300 transition cursor-pointer"
            title="Cancel"
          >
            <X size={13} />
          </button>
        </form>
      )}

      {/* Inline New Folder Form */}
      {isCreatingFolder && (
        <form
          onSubmit={handleCreateFolderSubmit}
          className="mb-2 flex items-center gap-1 p-1 bg-zinc-950 border border-zinc-700 rounded-lg shadow-inner"
        >
          <FolderPlus size={13} className="text-amber-500 ml-1 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="folder-name"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setIsCreatingFolder(false);
                setNewFolderName("");
              }
            }}
            className="w-full bg-transparent text-xs text-zinc-100 font-mono focus:outline-none placeholder:text-zinc-600 px-1"
          />
          <button
            type="submit"
            className="p-1 text-emerald-400 hover:text-emerald-300 transition cursor-pointer"
            title="Create folder"
          >
            <Check size={13} />
          </button>
          <button
            type="button"
            onClick={() => {
              setIsCreatingFolder(false);
              setNewFolderName("");
            }}
            className="p-1 text-zinc-500 hover:text-zinc-300 transition cursor-pointer"
            title="Cancel"
          >
            <X size={13} />
          </button>
        </form>
      )}

      {/* File Tree List */}
      <div className="flex-1 overflow-y-auto space-y-0.5 custom-scrollbar pr-0.5">
        {hasChildren ? (
          Object.keys(treeRoot.children)
            .sort((a, b) => {
              const aIsFolder = treeRoot.children[a].isFolder;
              const bIsFolder = treeRoot.children[b].isFolder;
              if (aIsFolder && !bIsFolder) return -1;
              if (!aIsFolder && bIsFolder) return 1;
              return a.localeCompare(b);
            })
            .map((childKey) => (
              <FileTreeNode
                key={treeRoot.children[childKey].path}
                node={treeRoot.children[childKey]}
                depth={0}
                currentFile={currentFile}
                onSelectFile={onSelectFile}
                onDeleteFile={handleDeleteFile}
                onDeleteFolder={handleDeleteFolder}
                onNewFileInFolder={handleNewFileInFolder}
                onNewFolderInFolder={handleNewFolderInFolder}
                expandedFolders={expandedFolders}
                toggleFolder={toggleFolder}
              />
            ))
        ) : (
          /* Clean Empty State */
          <div className="flex flex-col items-center justify-center py-8 px-2 text-center text-zinc-500 h-full">
            <div className="w-12 h-12 rounded-2xl bg-zinc-800/40 border border-zinc-700/40 flex items-center justify-center mb-3 text-zinc-400">
              <Folder size={22} className="opacity-70" />
            </div>
            <p className="text-xs font-medium text-zinc-300">
              No files yet
            </p>
            <p className="text-[11px] text-zinc-500 mt-1 mb-3">
              Create a file or upload from your machine
            </p>

            <div className="flex flex-col gap-1.5 w-full max-w-[170px]">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-1.5 px-3 bg-zinc-800/80 hover:bg-zinc-750 text-zinc-200 text-xs rounded-lg transition border border-zinc-700/60 cursor-pointer shadow-sm active:scale-95 flex items-center justify-center gap-1.5"
              >
                <Upload size={12} />
                <span>Upload Files</span>
              </button>
              <button
                onClick={() => {
                  setNewFilePath("");
                  setIsCreatingFile(true);
                }}
                className="w-full py-1.5 px-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 text-xs rounded-lg transition border border-zinc-800 cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Plus size={12} />
                <span>New File</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer Hint */}
      {fileCount > 0 && (
        <div className="pt-2 border-t border-zinc-800/70 text-[10px] text-zinc-500 flex items-center justify-between">
          <span className="truncate">Hover folder to add files or folders</span>
          <button
            onClick={toggleExpandAll}
            className="hover:text-zinc-300 transition text-[10px] cursor-pointer"
          >
            Toggle all
          </button>
        </div>
      )}
    </div>
  );
};

export default FileExplorer;
