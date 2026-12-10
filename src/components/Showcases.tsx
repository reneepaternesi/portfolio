"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FolderGit2,
  ExternalLink,
  Sparkles,
  Layers,
  Globe,
  Palette,
  Building2,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";

const showcases = [
  {
    index: "01",
    shortTitle: "AI Job Triage",
    title: "AI Job Triage Dashboard (RemoteUS Matcher)",
    description:
      "An AI-augmented dashboard built with Next.js, Prisma, and Supabase. Evaluates remote job postings using the Gemini LLM for precision matching.",
    tech: ["Next.js", "Prisma", "Supabase", "Gemini API"],
    url: "https://github.com/reneepaternesi/remote-us-matcher",
    accent: "from-emerald-500/25 via-emerald-950/40 to-gray-950",
    glow: "bg-emerald-400/20",
    icon: Sparkles,
  },
  {
    index: "02",
    shortTitle: "React 19 Enterprise",
    title: "React 19 Enterprise Architecture",
    description:
      "A cutting-edge React architecture demonstrating Next.js 16, React 19, Tailwind v4, and state orchestration using XState and Zustand.",
    tech: ["Next.js 16", "React 19", "XState", "Tailwind v4"],
    url: "https://github.com/reneepaternesi/react19-enterprise-architecture",
    accent: "from-cyan-500/25 via-cyan-950/40 to-gray-950",
    glow: "bg-cyan-400/20",
    icon: Layers,
  },
  {
    index: "03",
    shortTitle: "Nuxt 3 SSR",
    title: "Nuxt 3 SSR Architecture",
    description:
      "A production-ready Server-Side Rendering (SSR) architecture boilerplate utilizing Vue 3, Nuxt 3, Pinia for hydration, and Tailwind CSS.",
    tech: ["Vue 3", "Nuxt 3", "Pinia", "SSR"],
    url: "https://github.com/reneepaternesi/nuxt-ssr-architecture",
    accent: "from-teal-500/25 via-teal-950/40 to-gray-950",
    glow: "bg-teal-400/20",
    icon: Globe,
  },
  {
    index: "04",
    shortTitle: "Rollup Design System",
    title: "React Rollup Design System",
    description:
      "White-label Design System Architecture Showcase powered by React, Rollup, Styled Components, and robust Storybook documentation.",
    tech: ["React", "Rollup", "Storybook", "Styled Components"],
    url: "https://github.com/reneepaternesi/react-rollup-ds-architecture",
    accent: "from-violet-500/25 via-violet-950/40 to-gray-950",
    glow: "bg-violet-400/20",
    icon: Palette,
  },
  {
    index: "05",
    shortTitle: "Open House Dashboard",
    title: "Real Estate Open House Dashboard",
    description:
      "Robust React application managing property viewings, featuring custom hooks for state management and native browser History API syncing.",
    tech: ["React", "Custom Hooks", "History API", "Performance"],
    url: "https://github.com/reneepaternesi/real-estate-open-house-dashboard",
    accent: "from-amber-500/20 via-amber-950/35 to-gray-950",
    glow: "bg-amber-400/15",
    icon: Building2,
  },
];

export default function Showcases() {
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);

  const focusPanel = (index: number) => {
    setActiveIndex(index);
    panelRefs.current[index]?.focus();
  };

  return (
    <section className="py-24" id="showcases">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-3xl font-bold text-gray-100 flex items-center gap-4 flex-1">
            <span className="text-emerald-400 font-mono text-xl">01.</span>{" "}
            Architectural Showcases
            <div className="h-[1px] bg-gray-800 flex-1 ml-4 hidden sm:block" />
          </h2>
          <p className="text-xs font-mono text-gray-500">
            <span className="hidden md:inline">Hover or focus a panel to explore</span>
            <span className="md:hidden">Tap a panel to expand</span>
          </p>
        </div>

        {/* Desktop: Horizontal Accordion | Mobile: Vertical Accordion */}
        <div
          className="flex flex-col md:flex-row gap-3 md:h-[430px]"
          aria-label="Architectural Showcases"
        >
          {showcases.map((project, idx) => {
            const isActive = idx === activeIndex;
            const Icon = project.icon;

            return (
              <article
                key={project.url}
                ref={(el) => {
                  panelRefs.current[idx] = el;
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                tabIndex={0}
                aria-current={isActive ? "true" : undefined}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    if (e.target === e.currentTarget) {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                    e.preventDefault();
                    focusPanel((idx + 1) % showcases.length);
                  } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                    e.preventDefault();
                    focusPanel((idx - 1 + showcases.length) % showcases.length);
                  }
                }}
                className={[
                  "relative overflow-hidden rounded-2xl border cursor-pointer select-none",
                  "bg-gradient-to-b",
                  project.accent,
                  "transition-[flex-grow,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400",
                  isActive
                    ? "md:flex-[3.4] border-emerald-500/50 shadow-lg shadow-emerald-950/40"
                    : "md:flex-[0.75] border-gray-800/90 hover:border-gray-700",
                ].join(" ")}
              >
                {/* Subtle architectural dot-grid backdrop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />

                {/* Soft ambient glow when expanded */}
                <div
                  aria-hidden="true"
                  className={[
                    "pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full blur-3xl transition-opacity duration-500",
                    project.glow,
                    isActive ? "opacity-100" : "opacity-0",
                  ].join(" ")}
                />

                {/* Mobile Collapsed Header Strip */}
                <div
                  className={[
                    "relative z-10 flex md:hidden items-center justify-between px-5 py-4",
                    isActive ? "hidden" : "flex",
                  ].join(" ")}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-xs text-emerald-400/80 tracking-widest">
                      {project.index}
                    </span>
                    <Icon className="w-4 h-4 text-gray-400 shrink-0" />
                    <span className="text-sm font-semibold text-gray-200 truncate">
                      {project.shortTitle}
                    </span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-500 shrink-0" />
                </div>

                {/* Desktop Collapsed Vertical Strip */}
                <div
                  className={[
                    "hidden md:flex flex-col items-center justify-between h-full py-6 px-3 transition-opacity duration-300",
                    isActive
                      ? "opacity-0 pointer-events-none absolute inset-0"
                      : "opacity-100",
                  ].join(" ")}
                >
                  <span className="font-mono text-xs text-emerald-400/80 tracking-widest">
                    {project.index}
                  </span>

                  <span
                    className="text-sm font-semibold tracking-wide text-gray-300 whitespace-nowrap"
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                  >
                    {project.shortTitle}
                  </span>

                  <Icon className="w-5 h-5 text-gray-400" />
                </div>

                {/* Expanded Content (Active panel on both Mobile & Desktop) */}
                <div
                  className={[
                    "relative z-10 flex-col justify-between h-full p-6 md:p-7 transition-opacity duration-300",
                    isActive
                      ? "flex opacity-100 md:delay-100"
                      : "hidden md:flex md:opacity-0 md:pointer-events-none md:absolute md:inset-0",
                  ].join(" ")}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5 md:mb-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-gray-950/70 border border-gray-800 text-emerald-400">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-xs text-emerald-400 tracking-widest uppercase">
                          Showcase {project.index}
                        </span>
                      </div>

                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isActive ? 0 : -1}
                        aria-hidden={!isActive}
                        aria-label={`Open ${project.title} on GitHub`}
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 rounded-lg text-gray-400 hover:text-emerald-400 hover:bg-gray-900/70 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-gray-100 leading-snug mb-3">
                      {project.title}
                    </h3>

                    <p className="text-gray-300/90 text-sm md:text-base leading-relaxed max-w-lg">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <ul className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <li
                          key={t}
                          className="text-xs font-mono text-emerald-300/90 bg-gray-950/70 border border-gray-800 px-2.5 py-1 rounded-md"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isActive ? 0 : -1}
                      aria-hidden={!isActive}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      <FolderGit2 className="w-4 h-4" />
                      View Repository
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
