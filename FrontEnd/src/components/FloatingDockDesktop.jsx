import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "../lib/utils";
import { LogIn, UserPlus, FileText, Users, FolderGit2, Home } from "lucide-react";

const FloatingDockDesktop = ({ className, visibleItems = {} }) => {
  let mouseX = useMotionValue(Infinity);
  const navigate = useNavigate();

  const allItems = [
    {
      key: "login",
      title: "Login",
      icon: <LogIn size={20} />,
      path: "/login",
      isExternal: false,
    },
    {
      key: "signup",
      title: "Sign Up",
      icon: <UserPlus size={20} />,
      path: "/signup",
      isExternal: false,
    },
    {
      key: "home",
      title: "Home",
      icon: <Home size={20} />,
      path: "/",
      isExternal: false,
    },
    {
      key: "projects",
      title: "Projects",
      icon: <FolderGit2 size={20} />,
      path: "/projects",
      isExternal: false,
    },
    {
      key: "docs",
      title: "Documentation",
      icon: <FileText size={20} />,
      path: "/documentation",
      isExternal: false,
    },
    {
      key: "team",
      title: "Team",
      icon: <Users size={20} />,
      path: "/developers",
      isExternal: false,
    },
  ];

  const filteredItems = allItems.filter((item) => visibleItems[item.key]);

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "z-50 mx-auto flex h-14 gap-3 items-center rounded-2xl bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/90 px-3.5 shadow-2xl shadow-black/80 pointer-events-auto",
        className
      )}
    >
      {filteredItems.map(({ key, ...itemProps }) => (
        <IconContainer
          mouseX={mouseX}
          key={key}
          {...itemProps}
          navigate={navigate}
        />
      ))}
    </motion.div>
  );
};

function IconContainer({ mouseX, title, icon, path, isExternal, navigate }) {
  let ref = useRef(null);

  let distance = useTransform(mouseX, (val) => {
    let bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  let widthTransform = useTransform(distance, [-120, 0, 120], [38, 54, 38]);
  let heightTransform = useTransform(distance, [-120, 0, 120], [38, 54, 38]);

  let widthTransformIcon = useTransform(distance, [-120, 0, 120], [18, 24, 18]);
  let heightTransformIcon = useTransform(distance, [-120, 0, 120], [18, 24, 18]);

  let width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 160,
    damping: 14,
  });
  let height = useSpring(heightTransform, {
    mass: 0.1,
    stiffness: 160,
    damping: 14,
  });

  let widthIcon = useSpring(widthTransformIcon, {
    mass: 0.1,
    stiffness: 160,
    damping: 14,
  });
  let heightIcon = useSpring(heightTransformIcon, {
    mass: 0.1,
    stiffness: 160,
    damping: 14,
  });

  const [hovered, setHovered] = useState(false);

  const handleClick = (e) => {
    if (!isExternal) {
      e.preventDefault();
      navigate(path);
    }
  };

  return (
    <motion.div
      ref={ref}
      style={{ width, height }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
      className="aspect-square rounded-xl bg-zinc-800/70 hover:bg-zinc-700/80 border border-zinc-700/50 flex items-center justify-center relative cursor-pointer transition-colors active:scale-95"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 4, x: "-50%" }}
            className="px-2.5 py-1 whitespace-pre rounded-lg bg-zinc-900/95 border border-zinc-700/90 text-white absolute left-1/2 -top-9 w-fit text-xs font-bold tracking-wide shadow-2xl shadow-black/80 pointer-events-none z-50"
          >
            {title}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        style={{ width: widthIcon, height: heightIcon }}
        className="flex items-center justify-center text-zinc-300 hover:text-white"
      >
        {isExternal ? (
          <a
            href={path}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full h-full"
            onClick={(e) => e.stopPropagation()}
          >
            {icon}
          </a>
        ) : (
          <div className="flex items-center justify-center w-full h-full">
            {icon}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default FloatingDockDesktop;
