"use client";
// Import animation, icons and reusable UI components
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { CustomImage } from "./CustomImage";
import { useEffect, useState } from "react";
import FloatingDockDesktop from "./FloatingDockDesktop";

export const Developers = ({ autoplay = false }) => {
  const [active, setActive] = useState(0);
  const testimonials = [
    {
      name: "Ahish Ragav",
      designation: "Full-Stack Architect & Core Lead",
      quote:
        "Architecting real-time collaboration with scalable protocols and intuitive interfaces to empower developers worldwide.",
      src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=3540&auto=format&fit=crop",
    },
    {
      name: "Sai Vikas Suthapalli",
      designation: "Platform & Real-Time Systems Engineer",
      quote:
        "Building ultra-low latency synchronization and in-browser execution environments for seamless developer workflows.",
      src: "/sai_vikas_suthapalli.jpg",
    },
    {
      name: "Vishwanth Bobba",
      designation: "Backend & Systems Infrastructure Engineer",
      quote:
        "Engineering resilient distributed backend systems, secure session lifecycles, and high-throughput communication pipelines.",
      src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=3540&auto=format&fit=crop",
    },
    {
      name: "Sri Charan",
      designation: "Frontend & WebContainer Systems Engineer",
      quote:
        "Crafting fluid, minimalist interfaces with WebContainer virtualization that turn the browser into a high-performance IDE.",
      src: "/sri_charan.jpg",
    },
  ];

  const handleNext = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const isActive = (index) => {
    return index === active;
  };

  const randomRotateY = () => {
    return Math.floor(Math.random() * 11) - 5;
  };

  useEffect(() => {
    if (autoplay) {
      const interval = setInterval(handleNext, 5000);
      return () => clearInterval(interval);
    }
  }, [autoplay]);

  return (
    <div className="bg-zinc-950 min-h-screen select-none font-sans text-zinc-100 flex flex-col justify-between relative overflow-x-hidden pb-28 md:pb-32">
      {/* Ambient background illumination */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-zinc-800/15 via-zinc-900/10 to-transparent pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Bar Back Link */}
      <div className="absolute top-6 left-6 md:top-8 md:left-8 z-30">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white px-3 py-1.5 rounded-lg bg-zinc-900/60 border border-zinc-800 hover:bg-zinc-800/80 transition"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto w-full antialiased px-6 pt-14 pb-32 md:pt-16 md:pb-40 relative z-10 flex flex-col justify-center flex-1">
        {/* Header Tag */}
        <div className="text-center mb-10 md:mb-12">
          <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-wider uppercase text-zinc-300 bg-zinc-900/90 border border-zinc-700/80 rounded-full mb-4 shadow-md">
            Core Engineering Team
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Built by Developers, for Developers
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-8 md:p-12 shadow-2xl backdrop-blur-xl">
          <div>
            <div className="relative h-72 md:h-80 w-full">
              <AnimatePresence>
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.name}
                    initial={{
                      opacity: 0,
                      scale: 0.9,
                      z: -100,
                      rotate: randomRotateY(),
                    }}
                    animate={{
                      opacity: isActive(index) ? 1 : 0.4,
                      scale: isActive(index) ? 1 : 0.95,
                      z: isActive(index) ? 0 : -100,
                      rotate: isActive(index) ? 0 : randomRotateY(),
                      zIndex: isActive(index)
                        ? 999
                        : testimonials.length + 2 - index,
                      y: isActive(index) ? [0, -40, 0] : 0,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.9,
                      z: 100,
                      rotate: randomRotateY(),
                    }}
                    transition={{
                      duration: 0.4,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 origin-bottom"
                  >
                    <CustomImage
                      src={testimonial.src}
                      alt={testimonial.name}
                      width={320}
                      height={320}
                      draggable={false}
                      className="h-full w-full rounded-2xl border border-zinc-700/60 shadow-xl"
                      objectFit="cover"
                      objectPosition="center"
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex justify-between flex-col h-full min-h-[220px]">
            <motion.div
              key={active}
              initial={{
                y: 15,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
              }}
              exit={{
                y: -15,
                opacity: 0,
              }}
              transition={{
                duration: 0.25,
                ease: "easeInOut",
              }}
            >
              <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                {testimonials[active].name}
              </h3>
              <p className="text-xs md:text-sm font-bold text-indigo-400 mt-1.5 tracking-wide uppercase">
                {testimonials[active].designation}
              </p>
              <motion.p className="text-base md:text-lg text-zinc-200 mt-6 leading-relaxed font-normal">
                {testimonials[active].quote.split(" ").map((word, index) => (
                  <motion.span
                    key={index}
                    initial={{
                      filter: "blur(6px)",
                      opacity: 0,
                      y: 4,
                    }}
                    animate={{
                      filter: "blur(0px)",
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: 0.2,
                      ease: "easeInOut",
                      delay: 0.015 * index,
                    }}
                    className="inline-block"
                  >
                    {word}&nbsp;
                  </motion.span>
                ))}
              </motion.p>
            </motion.div>

            <div className="flex items-center justify-between pt-8 border-t border-zinc-800/80 mt-6">
              {/* Indicator dots */}
              <div className="flex gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActive(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active === idx ? "w-6 bg-zinc-200" : "w-1.5 bg-zinc-700 hover:bg-zinc-600"
                    }`}
                  />
                ))}
              </div>

              {/* Navigation arrows */}
              <div className="flex gap-2">
                <button
                  onClick={handlePrev}
                  className="h-8 w-8 rounded-full bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Previous member"
                >
                  <IconArrowLeft size={16} />
                </button>
                <button
                  onClick={handleNext}
                  className="h-8 w-8 rounded-full bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Next member"
                >
                  <IconArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FloatingDockDesktop
        visibleItems={{
          login: true,
          signup: true,
          home: true,
          docs: true,
          team: true,
          projects: true,
        }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-auto"
      />
    </div>
  );
};