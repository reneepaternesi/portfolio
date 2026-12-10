"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Code2, Layout, Wrench, CheckCircle2, Bot } from "lucide-react";
import { useRef, type MouseEvent, type ReactNode } from "react";

interface TechCategory {
  title: string;
  icon: ReactNode;
  skills: string[];
  fullWidth?: boolean;
}

const categories: TechCategory[] = [
  {
    title: "Languages & Frameworks",
    icon: <Code2 className="w-5 h-5 text-emerald-400" />,
    skills: [
      "TypeScript",
      "JavaScript (ES6+)",
      "React / Next.js",
      "Vue.js",
      "HTML5 / CSS3",
      "REST APIs",
    ],
  },
  {
    title: "Architecture & Styling",
    icon: <Layout className="w-5 h-5 text-emerald-400" />,
    skills: [
      "Design Systems",
      "Component Libraries",
      "Tailwind CSS",
      "UI Architecture",
      "Web Vitals & Performance",
      "Responsive Design",
    ],
  },
  {
    title: "State & Build Tooling",
    icon: <Wrench className="w-5 h-5 text-emerald-400" />,
    skills: [
      "React Context",
      "Custom Hooks",
      "Vite",
      "Webpack",
      "Git",
      "CI/CD Pipelines",
    ],
  },
  {
    title: "Testing & QA",
    icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
    skills: [
      "Jest",
      "React Testing Library",
      "Vitest",
      "Unit & Integration Testing",
    ],
  },
  {
    title: "AI-Augmented Workflows",
    icon: <Bot className="w-5 h-5 text-emerald-400" />,
    skills: [
      "Claude",
      "Gemini",
      "GitHub Copilot",
      "Google Antigravity",
    ],
    fullWidth: true,
  },
];

function SpotlightCard({
  category,
  index,
  prefersReducedMotion,
}: {
  category: TechCategory;
  index: number;
  prefersReducedMotion: boolean | null;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--spotlight-x", `${event.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--spotlight-y", `${event.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: prefersReducedMotion ? 0 : index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative overflow-hidden p-6 bg-gray-900/35 rounded-xl border border-gray-800/60 transition-colors duration-300 hover:border-emerald-400/35 ${
        category.fullWidth ? "md:col-span-2" : ""
      }`}
    >
      {/* Cursor spotlight glow */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(16, 185, 129, 0.14), transparent 65%)",
          }}
        />
      )}

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/10 border border-emerald-400/20">
            {category.icon}
          </div>
          <h3 className="text-lg font-semibold text-gray-200">{category.title}</h3>
        </div>
        <ul
          className={`grid gap-3 ${
            category.fullWidth
              ? "grid-cols-2 sm:grid-cols-4"
              : "grid-cols-2"
          }`}
        >
          {category.skills.map((skill) => (
            <li
              key={skill}
              className="text-sm text-gray-400 flex items-center transition-colors duration-200 group-hover:text-gray-300"
            >
              <span className="w-1.5 h-1.5 bg-emerald-400/60 rounded-full mr-2 shrink-0"></span>
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function TechStack() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-24" id="tech">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-gray-100 mb-12 flex items-center gap-4">
          <span className="text-emerald-400 font-mono text-xl">03.</span> Tech Stack & Tools
          <div className="h-[1px] bg-gray-800 flex-1 ml-4"></div>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat, idx) => (
            <SpotlightCard
              key={cat.title}
              category={cat}
              index={idx}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
