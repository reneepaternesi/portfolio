"use client";

import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { useRef, useState } from "react";

const jobs = [
  {
    company: "Halo Media",
    role: "Frontend Engineer (Design Systems & UI)",
    period: "Jan 2024 - Present",
    points: [
      "Developed a Next.js-based employee benefits portal serving as the primary frontend across multiple user journeys.",
      "Led end-to-end typography migration and mobile-first responsiveness initiatives across 10+ core UI components.",
      "Contributed to an internal Design System monorepo (Nx), managing versioning and publishing pipelines.",
      "Pioneered AI-augmented development practices using agentic tools (Claude/DeepMind) for automated code audits and large-scale refactoring."
    ]
  },
  {
    company: "CoderHouse",
    role: "Sr Frontend Developer",
    period: "Feb 2022 - Oct 2023",
    points: [
      "Led the development of a Vue.js component library designed to be shared across different micro-frontends.",
      "Established shared UI standards for multiple product squads and implemented responsive UX designs.",
      "Tested and maintained critical web page functionality across a major platform migration project."
    ]
  },
  {
    company: "Rappi",
    role: "Sr Frontend Developer",
    period: "Jul 2019 - Feb 2022",
    points: [
      "Developed a React component library to be shared between different web squads, supporting micro-frontend architecture.",
      "Implemented and tested core restaurant storefront and ordering UI flows across web squads.",
      "Mentored junior engineers and ensured pixel-perfect, responsive UI deliverables."
    ]
  },
  {
    company: "AG2 Technology LLC",
    role: "Sr Frontend Developer",
    period: "Feb 2015 - Jul 2019",
    points: [
      "Implemented and tested a complex module integrated within the client web page to configure Print on Demand products.",
      "Maintained legacy architectures using Angular.js, HTML, CSS3, and jQuery.",
      "Collaborated closely with backend engineers to consume RESTful APIs for robust e-commerce configurations."
    ]
  }
];

const olderJobs = [
  {
    company: "Belatrix Software",
    role: "Java Developer (Front-end focus)",
    period: "Jan 2010 - Feb 2014",
    points: ["Led front-end development initiatives for various client web projects."]
  },
  {
    company: "Clifton Myers Enterprises",
    role: "Systems Programmer Analyst",
    period: "Mar 2009 - Dec 2009",
    points: ["Managed database conversions and software development tasks."]
  },
  {
    company: "Proyectos Informáticos Suris",
    role: "Systems Programmer Analyst",
    period: "Sep 2006 - Feb 2009",
    points: ["Implemented META4 Human Resources System as part of a Software Factory."]
  },
  {
    company: "IMPSA",
    role: "Technical Assistant",
    period: "Sep 2005 - Sep 2006",
    points: ["Executed database migrations and provided technical support."]
  },
  {
    company: "Inden S.A.",
    role: "Jr Information System Analyst",
    period: "Mar 2005 - Sep 2005",
    points: ["Developed computer security plans, database migrations, and procedure manuals."]
  }
];

function OlderExperienceTimeline({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean | null;
}) {
  const olderTimelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: olderTimelineRef,
    offset: ["start 85%", "end 92%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div ref={olderTimelineRef} className="relative pt-12 pb-2">
      {/* Background static track */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-14 bottom-2 w-[2px] rounded-full bg-gray-800/80"
      />
      {/* Scroll-linked glowing progress line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: prefersReducedMotion ? 1 : smoothProgress }}
        className="absolute left-0 top-14 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-emerald-400/80 via-emerald-300/70 to-emerald-500/80 shadow-[0_0_12px_rgba(52,211,153,0.6)]"
      />

      <div className="space-y-12">
        {olderJobs.map((job, idx) => (
          <motion.article
            key={job.company}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: prefersReducedMotion ? 0 : idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative pl-8 group"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-2 flex h-3 w-3 items-center justify-center"
            >
              <span className="h-3 w-3 rounded-full bg-emerald-400/80 ring-4 ring-gray-950 shadow-[0_0_10px_rgba(52,211,153,0.5)] transition-transform duration-300 group-hover:scale-125" />
            </span>
            <h3 className="text-lg font-bold text-gray-300">
              {job.role} <span className="text-emerald-400/80">@ {job.company}</span>
            </h3>
            <p className="text-xs font-mono text-gray-500 mb-3 mt-1">{job.period}</p>
            <ul className="space-y-2">
              {job.points.map((point, i) => (
                <li key={i} className="text-gray-400 flex items-start text-sm">
                  <span className="text-emerald-400/70 mr-2">▹</span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  const [showOlder, setShowOlder] = useState(false);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section className="py-24" id="experience">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-gray-100 mb-12 flex items-center gap-4">
          <span className="text-emerald-400 font-mono text-xl">02.</span> Where I&apos;ve Worked
          <div className="h-[1px] bg-gray-800 flex-1 ml-4"></div>
        </h2>

        <div ref={timelineRef} className="relative">
          {/* Background static track */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-gray-800/80"
          />
          {/* Scroll-linked glowing progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: prefersReducedMotion ? 1 : smoothProgress }}
            className="absolute left-0 top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-emerald-400 via-emerald-300 to-emerald-500 shadow-[0_0_12px_rgba(52,211,153,0.75)]"
          />

          <div className="space-y-12">
            {jobs.map((job, idx) => (
              <motion.article
                key={job.company}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-8 group"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-2 flex h-3 w-3 items-center justify-center"
                >
                  <span className="h-3 w-3 rounded-full bg-emerald-400 ring-4 ring-gray-950 shadow-[0_0_10px_rgba(52,211,153,0.65)] transition-transform duration-300 group-hover:scale-125" />
                </span>
                <h3 className="text-xl font-bold text-gray-200">
                  {job.role} <span className="text-emerald-400">@ {job.company}</span>
                </h3>
                <p className="text-sm font-mono text-gray-500 mb-4 mt-1">{job.period}</p>
                <ul className="space-y-3">
                  {job.points.map((point, i) => (
                    <li key={i} className="text-gray-400 flex items-start">
                      <span className="text-emerald-400 mr-2">▹</span>
                      <span className="text-sm leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setShowOlder(!showOlder)}
            className="cursor-pointer px-6 py-3 border border-emerald-400/50 text-emerald-400 hover:bg-emerald-400/10 rounded-lg transition-colors font-mono text-sm"
          >
            {showOlder ? "Hide previous experience" : "Show previous experience (2005 - 2014)"}
          </button>
        </div>

        <AnimatePresence>
          {showOlder && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="-ml-4 pl-4 overflow-hidden"
            >
              <OlderExperienceTimeline prefersReducedMotion={prefersReducedMotion} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
