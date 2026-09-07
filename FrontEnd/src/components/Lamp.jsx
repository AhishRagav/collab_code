import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import FloatingDockDesktop from "./FloatingDockDesktop";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Sparkles,
  Terminal,
  Users,
  Cpu,
  Play,
  Check,
} from "lucide-react";

export function Lamp() {
  return (
    <div className="select-none bg-zinc-950 min-h-screen text-zinc-100 font-sans relative overflow-x-hidden selection:bg-zinc-800 selection:text-white pb-36">
      {/* Background Ambient Illumination & Dot Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#3f3f46_1px,transparent_1px)] [background-size:28px_28px] opacity-20 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[340px] bg-gradient-to-b from-indigo-500/15 via-zinc-800/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[380px] h-[1px] bg-gradient-to-r from-transparent via-zinc-500/40 to-transparent pointer-events-none" />

      {/* Top Minimal Navigation Bar */}
      <header className="relative z-20 max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white shadow-md shadow-black/50">
            <Terminal size={17} className="text-zinc-100" />
          </div>
          <span className="font-extrabold text-base tracking-tight text-white">
            Collab<span className="text-zinc-400 font-semibold">Code</span>
          </span>
          <span className="ml-1 px-2.5 py-0.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-[11px] font-mono font-bold text-emerald-400">
            v1.0
          </span>
        </div>

        <nav className="flex items-center gap-2 sm:gap-4 text-xs font-semibold text-zinc-400">
          <Link
            to="/documentation"
            className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-zinc-900/80 transition"
          >
            Docs
          </Link>
          <Link
            to="/developers"
            className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-zinc-900/80 transition"
          >
            Team
          </Link>
          <Link
            to="/login"
            className="px-4 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700/80 font-semibold transition shadow-sm"
          >
            Sign In
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 pt-12 sm:pt-16 pb-12 flex flex-col items-center text-center max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800/90 text-xs text-zinc-300 mb-8 backdrop-blur-md shadow-xl shadow-black/50">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-bold text-white tracking-wide">Real-Time Collaboration</span>
            <span className="text-zinc-600 font-bold">•</span>
            <span className="text-zinc-400 font-medium">WebContainers & Gemini AI</span>
          </div>

          {/* Hero Title */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-white leading-[1.06]">
            Code together,{" "}
            <span className="bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
              seamlessly.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-xl text-zinc-400 max-w-2xl font-normal leading-relaxed">
            A minimalist collaborative IDE powered by real-time Socket.io rooms,
            in-browser Node.js execution, and intelligent Gemini AI workflows.
          </p>

          {/* Action CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white hover:bg-zinc-100 text-zinc-950 font-bold text-sm tracking-tight transition-all duration-200 shadow-xl shadow-white/10 hover:shadow-white/20 active:scale-95 cursor-pointer"
            >
              <Code2 size={18} />
              <span>Open Workspace</span>
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/documentation"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900/90 hover:bg-zinc-850 text-white border border-zinc-700/80 font-bold text-sm tracking-tight transition-all duration-200 backdrop-blur-md active:scale-95 cursor-pointer shadow-md"
            >
              <BookOpen size={17} />
              <span>Documentation</span>
            </Link>
          </div>
        </motion.div>

        {/* Interactive / Visual IDE Preview Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full max-w-4xl mt-14 bg-zinc-900/60 border border-zinc-800/90 rounded-2xl shadow-2xl backdrop-blur-xl overflow-hidden text-left"
        >
          {/* Window Header */}
          <div className="h-11 bg-zinc-950/80 border-b border-zinc-800/80 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
              <div className="ml-2 px-2.5 py-0.5 rounded-md bg-zinc-900 border border-zinc-800/80 text-[11px] font-mono text-zinc-400">
                collab-code / workspace / server.js
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-zinc-400 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>3 Connected</span>
              </div>
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600/90 text-white text-xs font-medium shadow-sm">
                <Play size={11} fill="currentColor" />
                <span>Run</span>
              </div>
            </div>
          </div>

          {/* Window Content: Mini Chat & Code Editor */}
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[260px] font-mono text-xs">
            {/* Left Column: Chat Simulation */}
            <div className="md:col-span-4 bg-zinc-950/50 border-b md:border-b-0 md:border-r border-zinc-800/80 p-3.5 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider px-1">
                  Team Activity
                </div>

                <div className="p-2 rounded-lg bg-zinc-900/60 border border-zinc-800/60">
                  <div className="flex items-center justify-between text-[10px] text-zinc-400 mb-1">
                    <span className="font-medium text-zinc-300">Alice Dev</span>
                    <span>11:42 PM</span>
                  </div>
                  <p className="text-[11px] text-zinc-300 font-sans">
                    Let's test the real-time room sync and WebContainer execution!
                  </p>
                </div>

                <div className="p-2 rounded-lg bg-zinc-800/40 border border-zinc-700/50 ml-2">
                  <div className="flex items-center justify-between text-[10px] text-zinc-400 mb-1">
                    <span className="font-medium text-emerald-400">You</span>
                    <span>11:43 PM</span>
                  </div>
                  <p className="text-[11px] text-zinc-200 font-sans">
                    @ai create an express server with socket.io support
                  </p>
                </div>

                <div className="p-2 rounded-lg bg-indigo-950/20 border border-indigo-500/30">
                  <div className="flex items-center gap-1.5 text-[10px] text-indigo-300 mb-1">
                    <Sparkles size={11} />
                    <span className="font-semibold">Gemini AI</span>
                  </div>
                  <p className="text-[11px] text-zinc-300 font-sans">
                    ✓ Generated <code className="text-indigo-200">server.js</code> and mounted files into workspace.
                  </p>
                </div>
              </div>

              <div className="p-2 rounded-lg bg-zinc-900/80 border border-zinc-800 text-zinc-500 text-[11px] font-sans">
                Type @ai &lt;prompt&gt; to generate code...
              </div>
            </div>

            {/* Right Column: Code Editor Mock */}
            <div className="md:col-span-8 bg-zinc-950/80 p-4 overflow-x-auto flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 pb-3 mb-3 border-b border-zinc-800/60 text-zinc-500 text-[11px]">
                  <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-700/60 text-zinc-200">
                    server.js
                  </span>
                  <span className="px-2.5 py-1 rounded hover:bg-zinc-900 text-zinc-500">
                    package.json
                  </span>
                </div>

                <div className="space-y-1 font-mono text-[11px] leading-relaxed text-zinc-300">
                  <div className="flex">
                    <span className="w-7 text-zinc-600 select-none">1</span>
                    <div>
                      <span className="text-purple-400">import</span>{" "}
                      <span className="text-zinc-100">express</span>{" "}
                      <span className="text-purple-400">from</span>{" "}
                      <span className="text-emerald-400">"express"</span>;
                    </div>
                  </div>
                  <div className="flex">
                    <span className="w-7 text-zinc-600 select-none">2</span>
                    <div>
                      <span className="text-purple-400">import</span> &#123;{" "}
                      <span className="text-yellow-300">Server</span> &#125;{" "}
                      <span className="text-purple-400">from</span>{" "}
                      <span className="text-emerald-400">"socket.io"</span>;
                    </div>
                  </div>
                  <div className="flex">
                    <span className="w-7 text-zinc-600 select-none">3</span>
                    <div>&nbsp;</div>
                  </div>
                  <div className="flex">
                    <span className="w-7 text-zinc-600 select-none">4</span>
                    <div>
                      <span className="text-cyan-400">const</span>{" "}
                      <span className="text-zinc-100">app = express();</span>
                    </div>
                  </div>
                  <div className="flex">
                    <span className="w-7 text-zinc-600 select-none">5</span>
                    <div>
                      <span className="text-cyan-400">const</span>{" "}
                      <span className="text-zinc-100">io = new Server(server);</span>
                    </div>
                  </div>
                  <div className="flex">
                    <span className="w-7 text-zinc-600 select-none">6</span>
                    <div>&nbsp;</div>
                  </div>
                  <div className="flex">
                    <span className="w-7 text-zinc-600 select-none">7</span>
                    <div>
                      <span className="text-zinc-100">io.on(</span>
                      <span className="text-emerald-400">"connection"</span>
                      <span className="text-zinc-100">, (socket) =&gt; &#123;</span>
                    </div>
                  </div>
                  <div className="flex">
                    <span className="w-7 text-zinc-600 select-none">8</span>
                    <div className="text-zinc-500 pl-4">// Instant peer-to-peer workspace sync</div>
                  </div>
                  <div className="flex">
                    <span className="w-7 text-zinc-600 select-none">9</span>
                    <div>
                      <span className="text-zinc-100 pl-4">socket.on(</span>
                      <span className="text-emerald-400">"code-update"</span>
                      <span className="text-zinc-100">, (tree) =&gt; io.emit(</span>
                      <span className="text-emerald-400">"sync"</span>
                      <span className="text-zinc-100">, tree));</span>
                    </div>
                  </div>
                  <div className="flex">
                    <span className="w-7 text-zinc-600 select-none">10</span>
                    <div className="text-zinc-100">&#125;);</div>
                  </div>
                </div>
              </div>

              <div className="pt-3 mt-4 border-t border-zinc-800/60 flex items-center justify-between text-[10px] text-zinc-500">
                <span>WebContainer: Ready (port 3000)</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <Check size={11} /> Saved to cloud
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature Highlights Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full max-w-4xl mt-12 text-left">
          <div className="p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/90 backdrop-blur-md hover:border-zinc-700 transition shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-3.5 shadow-inner">
              <Users size={19} />
            </div>
            <h3 className="text-base font-bold text-white mb-1.5 tracking-tight">
              Real-Time Collaboration
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-normal">
              Dedicated Socket.io rooms sync code, active files, and workspace chat across teammates in real time.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/90 backdrop-blur-md hover:border-zinc-700 transition shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3.5 shadow-inner">
              <Cpu size={19} />
            </div>
            <h3 className="text-base font-bold text-white mb-1.5 tracking-tight">
              In-Browser Execution
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-normal">
              Run real Node.js applications and test dev servers directly inside the browser using WebContainers.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/90 backdrop-blur-md hover:border-zinc-700 transition shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-3.5 shadow-inner">
              <Sparkles size={19} />
            </div>
            <h3 className="text-base font-bold text-white mb-1.5 tracking-tight">
              Gemini AI Workflows
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-normal">
              Prompt Gemini with <code className="text-cyan-300 font-mono font-semibold">@ai</code> to generate multi-file project structures and code on demand.
            </p>
          </div>
        </div>
      </section>

      {/* Floating Dock Navigation */}
      <FloatingDockDesktop
        visibleItems={{
          login: true,
          signup: true,
          home: true,
          docs: true,
          team: true,
          projects: true,
        }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
      />
    </div>
  );
}

export default Lamp;

