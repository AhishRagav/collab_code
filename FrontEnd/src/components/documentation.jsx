import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import FloatingDockDesktop from './FloatingDockDesktop';

const DocumentationPage = () => {
    // All sections for the documentation
    const sections = [
        {
            id: "overview",
            title: "Overview",
            content: "Collab Code is a modern messaging application leveraging Socket.io for real-time communication, integrating Gemini AI via Google's Generative AI library, and utilizing the WebContainer API to run code directly in the browser. Users can interact with Gemini AI during conversations by starting their messages with @ai. The application is built using the MERN stack (MongoDB, Express, React, Node.js) alongside additional technologies to ensure seamless functionality."
        },
        {
            id: "features",
            title: "Features",
            content: [
                "Real-time messaging using Socket.io",
                "AI-powered responses with Gemini AI",
                "Secure authentication and session management",
                "Scalable architecture with robust backend and frontend segregation",
                "Comprehensive input validation and error handling"
            ]
        },
        {
            id: "tech-stack",
            title: "Tech Stack",
            content: [
                "Frontend: React.js with Tailwind CSS and the WebContainer API",
                "Backend: Node.js, Express.js, NodeGit, Passport",
                "AI Integration: Google Generative AI (Gemini)",
                "Database: MongoDB (with Mongoose for ODM)",
                "Real-time Communication: Socket.io"
            ]
        },
        {
            id: "folder-structure",
            title: "Folder Structure",
            codeBlock: `COLLAB CODE
├── BackEnd
│   ├── controllers
│   ├── middlewares
│   ├── routes
│   ├── services
│   ├── db
│   │   └── models
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── FrontEnd
│   ├── public
│   ├── src
│   ├── package.json
│   └── package-lock.json
├── README.md
└── package.json`
        },
        {
            id: "npm-packages",
            title: "Key NPM Packages",
            tables: [
                {
                    title: "Backend Packages",
                    headers: ["Package", "Description"],
                    rows: [
                        ["@google/generative-ai", "Google's Generative AI library"],
                        ["bcrypt", "Library for hashing passwords securely"],
                        ["cookie-parser", "Middleware to parse cookies"],
                        ["cors", "Middleware for handling Cross-Origin Resource Sharing"],
                        ["dotenv", "Loads environment variables from .env files"],
                        ["express", "Web framework for handling routes, middleware, and HTTP requests/responses"],
                        ["express-validator", "Library for validating and sanitizing user inputs"],
                        ["jsonwebtoken", "Token-based authentication"],
                        ["mongoose", "Object Data Modeling (ODM) library for MongoDB"],
                        ["morgan", "HTTP request logger middleware"],
                        ["nodegit", "Library for running Git commands in Node.js"],
                        ["passport", "Authentication middleware for Node.js"],
                        ["passport-github", "GitHub OAuth strategy for Passport"],
                        ["socket.io", "Real-time bidirectional communication"]
                    ]
                },
                {
                    title: "Frontend Packages",
                    headers: ["Package", "Description"],
                    rows: [
                        ["@radix-ui/react-label", "Accessible label component"],
                        ["@radix-ui/react-slot", "Primitive slot component from Radix"],
                        ["@react-oauth/google", "Google OAuth integration for React"],
                        ["@react-three/drei", "Helper components for react-three-fiber"],
                        ["@react-three/fiber", "React renderer for three.js"],
                        ["@tabler/icons-react", "Tabler icon set for React"],
                        ["@tailwindcss/vite", "Tailwind CSS plugin for Vite"],
                        ["@webcontainer/api", "Run Node.js apps in the browser"],
                        ["axios", "Promise-based HTTP client"],
                        ["class-variance-authority", "Conditional classNames utility"],
                        ["clsx", "Utility for constructing className strings"],
                        ["dotenv", "Loads environment variables"],
                        ["framer-motion", "Animation library for React"],
                        ["jwt-decode", "Decode JWT tokens"],
                        ["lucide-react", "Icon set for React"],
                        ["motion", "Animation helpers for React"],
                        ["prop-types", "Runtime type checking for React props"],
                        ["react", "JavaScript library for building user interfaces"],
                        ["react-dom", "Renders React components to the DOM"],
                        ["react-icons", "SVG icon library for React"],
                        ["react-router-dom", "Routing library for React"],
                        ["socket.io", "Real-time event library"],
                        ["socket.io-client", "Client for Socket.io"],
                        ["tailwind-merge", "Utility to merge Tailwind CSS classes"],
                        ["tailwind-scrollbar-hide", "Hide scrollbars with Tailwind"],
                        ["tailwindcss-animate", "Animations for Tailwind CSS"],
                        ["three", "3D library for WebGL"],
                        ["three-globe", "Globe visualization built on three.js"]
                    ]
                }
            ]
        },
        {
            id: "installation",
            title: "Installation",
            subsections: [
                {
                    title: "Prerequisites",
                    content: [
                        "Node.js and npm installed",
                        "MongoDB installed and running"
                    ]
                },
                {
                    title: "Steps",
                    steps: [
                        {
                            text: "Clone the repository:",
                            code: "git clone https://github.com/your-repo/COLLAB-CODE.git"
                        },
                        {
                            text: "Navigate to the project folder:",
                            code: "cd COLLAB-CODE"
                        },
                        {
                            text: "Install backend dependencies:",
                            code: "cd BackEnd\nnpm install"
                        },
                        {
                            text: "Install frontend dependencies:",
                            code: "cd ../FrontEnd\nnpm install"
                        },
                        {
                            text: "Configure environment variables:",
                            subtext: "Create a .env file in the BackEnd folder.",
                            code: "PORT=3000\nMONGO_URI=your_mongodb_connection_string\nJWT_SECRET=your_jwt_secret"
                        },
                        {
                            text: "Start the development server:",
                            subtext: "For backend:",
                            code: "cd BackEnd\nnpm run dev",
                            secondSubtext: "For frontend:",
                            secondCode: "cd ../FrontEnd\nnpm start"
                        }
                    ]
                }
            ]
        },
        {
            id: "usage",
            title: "Usage",
            steps: [
                {
                    text: "Open the application in your browser at http://localhost:3000."
                },
                {
                    text: "Sign up or log in to access the messaging interface."
                },
                {
                    text: "To interact with Gemini AI, start your message with @ai. For example:",
                    code: "@ai What is the weather today?"
                }
            ]
        },
        {
            id: "contributing",
            title: "Contributing",
            content: "We welcome contributions to enhance the functionality and performance of Collab Code. Please create a pull request with a detailed description of your changes."
        },
        {
            id: "license",
            title: "License",
            content: "This project is licensed under the MIT License."
        },
        {
            id: "acknowledgments",
            title: "Acknowledgments",
            content: [
                "Socket.io for enabling real-time communication",
                "Gemini AI for intelligent, conversational responses",
                "The open-source community for providing inspiration and tools"
            ]
        }
    ];

    const [activeSection, setActiveSection] = useState(sections[0].id);
    const isClickScrolling = useRef(false);

    useEffect(() => {
        const handleScroll = () => {
            if (isClickScrolling.current) return;

            const headerOffset = 140;
            let currentSectionId = sections[0].id;

            // When scrolled near the very bottom of the page, activate the last section
            const isNearBottom =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 70;

            if (isNearBottom) {
                currentSectionId = sections[sections.length - 1].id;
            } else {
                for (let i = 0; i < sections.length; i++) {
                    const el = document.getElementById(sections[i].id);
                    if (el) {
                        const rect = el.getBoundingClientRect();
                        if (rect.top <= headerOffset) {
                            currentSectionId = sections[i].id;
                        }
                    }
                }
            }

            setActiveSection(currentSectionId);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, [sections]);

    const scrollToSection = (sectionId) => {
        setActiveSection(sectionId);
        isClickScrolling.current = true;
        const element = document.getElementById(sectionId);
        if (element) {
            const headerOffset = 110;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
        setTimeout(() => {
            isClickScrolling.current = false;
        }, 800);
    };

    return (
        <div className="min-h-screen font-sans bg-zinc-950 text-zinc-100 selection:bg-zinc-800 selection:text-white pb-32">
            {/* Floating dock */}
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

            {/* Header */}
            <div className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-40">
                <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                        <Link
                            to="/"
                            className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition"
                            title="Back to Home"
                        >
                            <ArrowLeft size={16} />
                        </Link>
                        <div>
                            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mb-0.5">
                                <span className="font-bold text-zinc-300">CollabCode</span>
                                <span>/</span>
                                <span className="text-zinc-400">Documentation</span>
                            </div>
                            <h1 className="text-xl md:text-3xl font-extrabold tracking-tight text-white">
                                Technical Documentation & Guide
                            </h1>
                        </div>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-zinc-400">
                        <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 font-mono font-bold text-emerald-400">
                            v1.0.0
                        </span>
                        <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 font-semibold text-zinc-300">
                            MERN + Gemini AI
                        </span>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 pt-10 relative">
                <div className="lg:flex gap-10">
                    {/* Navigation sidebar */}
                    <div className="w-full lg:w-64 lg:sticky lg:top-28 h-fit mb-8 shrink-0">
                        <div className="bg-zinc-900/60 p-4 rounded-xl border border-zinc-800/80 backdrop-blur-sm">
                            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-300 mb-3 px-2">
                                Table of Contents
                            </h2>
                            <ul className="space-y-1 relative">
                                {sections.map((section) => {
                                    const isActive = activeSection === section.id;
                                    return (
                                        <li key={section.id} className="relative">
                                            {isActive && (
                                                <motion.div
                                                    layoutId="activeSectionPill"
                                                    className="absolute inset-0 bg-zinc-800/90 border border-zinc-700/80 rounded-lg shadow-sm"
                                                    transition={{
                                                        type: "spring",
                                                        stiffness: 350,
                                                        damping: 30,
                                                    }}
                                                />
                                            )}
                                            <button
                                                onClick={() => scrollToSection(section.id)}
                                                className={`relative z-10 text-left w-full py-2 px-3 rounded-lg text-sm cursor-pointer flex items-center justify-between group transition-colors duration-200 ${
                                                    isActive
                                                        ? "text-white font-bold"
                                                        : "text-zinc-400 hover:text-white hover:bg-zinc-800/30 font-medium"
                                                }`}
                                            >
                                                <span className="truncate">{section.title}</span>
                                                {isActive && (
                                                    <motion.span
                                                        layoutId="activeDot"
                                                        className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 shadow-sm shadow-emerald-400/60"
                                                        transition={{
                                                            type: "spring",
                                                            stiffness: 350,
                                                            damping: 30,
                                                        }}
                                                    />
                                                )}
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                        {sections.map((section) => (
                            <motion.section
                                key={section.id}
                                id={section.id}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.4 }}
                                className="mb-14 scroll-mt-28"
                            >
                                <div className="border-b border-zinc-800/80 pb-3 mb-5">
                                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                                        {section.title}
                                    </h2>
                                </div>

                                {section.content && !Array.isArray(section.content) && (
                                    <p className="text-zinc-300 leading-relaxed mb-6 text-sm md:text-base">
                                        {section.content}
                                    </p>
                                )}

                                {section.content && Array.isArray(section.content) && (
                                    <ul className="space-y-2 mb-6">
                                        {section.content.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2.5 text-zinc-300 text-sm md:text-base">
                                                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {section.codeBlock && (
                                    <div className="bg-zinc-900/80 rounded-xl p-4 mb-6 border border-zinc-800/80 overflow-x-auto">
                                        <pre className="text-zinc-300 font-mono text-xs leading-relaxed">
                                            {section.codeBlock}
                                        </pre>
                                    </div>
                                )}

                                {section.tables && section.tables.map((table, i) => (
                                    <div key={i} className="mb-8">
                                        <h3 className="text-base font-medium mb-3 text-zinc-200">
                                            {table.title}
                                        </h3>
                                        <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900/40">
                                            <table className="w-full border-collapse text-left text-sm">
                                                <thead>
                                                    <tr className="bg-zinc-900/80 border-b border-zinc-800 text-xs uppercase tracking-wider text-zinc-400">
                                                        {table.headers.map((header, j) => (
                                                            <th key={j} className="py-3 px-4 font-semibold">
                                                                {header}
                                                            </th>
                                                        ))}
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-zinc-800/50">
                                                    {table.rows.map((row, j) => (
                                                        <tr key={j} className="hover:bg-zinc-900/60 transition-colors">
                                                            {row.map((cell, k) => (
                                                                <td
                                                                    key={k}
                                                                    className={`py-2.5 px-4 text-xs ${
                                                                        k === 0 ? "font-mono font-medium text-zinc-200" : "text-zinc-400"
                                                                    }`}
                                                                >
                                                                    {cell}
                                                                </td>
                                                            ))}
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                ))}

                                {section.subsections && section.subsections.map((subsection, i) => (
                                    <div key={i} className="mb-6">
                                        <h3 className="text-lg font-medium mb-3 text-zinc-200">
                                            {subsection.title}
                                        </h3>

                                        {subsection.content && Array.isArray(subsection.content) && (
                                            <ul className="space-y-2 mb-4">
                                                {subsection.content.map((item, j) => (
                                                    <li key={j} className="flex items-start gap-2.5 text-zinc-300 text-sm">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 shrink-0" />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {subsection.steps && (
                                            <ol className="space-y-4 mb-4">
                                                {subsection.steps.map((step, j) => (
                                                    <li key={j} className="text-zinc-300 text-sm">
                                                        <div className="flex items-center space-x-2.5 mb-1.5">
                                                            <span className="bg-zinc-800 border border-zinc-700 text-zinc-300 rounded-full w-5 h-5 flex items-center justify-center text-xs font-mono">
                                                                {j + 1}
                                                            </span>
                                                            <span className="font-medium text-zinc-200">{step.text}</span>
                                                        </div>

                                                        {step.subtext && (
                                                            <p className="ml-7 text-zinc-400 text-xs mb-2">{step.subtext}</p>
                                                        )}

                                                        {step.code && (
                                                            <div className="ml-7 bg-zinc-900/80 border border-zinc-800 rounded-lg p-3 mb-3 overflow-x-auto">
                                                                <pre className="text-zinc-300 font-mono text-xs whitespace-pre-wrap">
                                                                    {step.code}
                                                                </pre>
                                                            </div>
                                                        )}

                                                        {step.secondSubtext && (
                                                            <p className="ml-7 text-zinc-400 text-xs mb-2">{step.secondSubtext}</p>
                                                        )}

                                                        {step.secondCode && (
                                                            <div className="ml-7 bg-zinc-900/80 border border-zinc-800 rounded-lg p-3 mb-2 overflow-x-auto">
                                                                <pre className="text-zinc-300 font-mono text-xs whitespace-pre-wrap">
                                                                    {step.secondCode}
                                                                </pre>
                                                            </div>
                                                        )}
                                                    </li>
                                                ))}
                                            </ol>
                                        )}
                                    </div>
                                ))}

                                {section.steps && (
                                    <ol className="space-y-4 mb-6">
                                        {section.steps.map((step, i) => (
                                            <li key={i} className="text-zinc-300 text-sm">
                                                <div className="flex items-center space-x-2.5 mb-1.5">
                                                    <span className="bg-zinc-800 border border-zinc-700 text-zinc-300 rounded-full w-5 h-5 flex items-center justify-center text-xs font-mono">
                                                        {i + 1}
                                                    </span>
                                                    <span className="font-medium text-zinc-200">{step.text}</span>
                                                </div>

                                                {step.code && (
                                                    <div className="ml-7 bg-zinc-900/80 border border-zinc-800 rounded-lg p-3 my-2 overflow-x-auto">
                                                        <pre className="text-zinc-300 font-mono text-xs">
                                                            {step.code}
                                                        </pre>
                                                    </div>
                                                )}
                                            </li>
                                        ))}
                                    </ol>
                                )}
                            </motion.section>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-16 pt-8 border-t border-zinc-800/80 text-center text-xs text-zinc-500">
                    <p>© {new Date().getFullYear()} CollabCode. Minimal, Collaborative, Developer First.</p>
                </div>
            </div>
        </div>
    );
};

export default DocumentationPage;