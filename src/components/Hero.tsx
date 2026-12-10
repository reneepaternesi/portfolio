"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const NAME_TEXT = "Renée Paternesi.";
const TYPE_START_DELAY_MS = 450;
const TYPE_CHAR_INTERVAL_MS = 55;
const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const GithubIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.4 5.4 0 0 0-1.5-3.8 5.4 5.4 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0c-2.7-1.8-3.9-1.4-3.9-1.4a5.4 5.4 0 0 0-.1 3.8 5.4 5.4 0 0 0-1.5 3.8c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" />
    <path d="M9 18c-4.5 1.5-5-2.5-7-3" />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [typedCount, setTypedCount] = useState(0);
  const [cursorPhase, setCursorPhase] = useState<"idle" | "typing" | "done">("idle");

  useEffect(() => {
    if (prefersReducedMotion) return;

    let intervalId: number | undefined;
    let hideCursorTimeoutId: number | undefined;

    const startTimeoutId = window.setTimeout(() => {
      setCursorPhase("typing");
      let current = 0;

      intervalId = window.setInterval(() => {
        current += 1;
        setTypedCount(current);

        if (current >= NAME_TEXT.length) {
          window.clearInterval(intervalId);
          hideCursorTimeoutId = window.setTimeout(() => {
            setCursorPhase("done");
          }, 550);
        }
      }, TYPE_CHAR_INTERVAL_MS);
    }, TYPE_START_DELAY_MS);

    return () => {
      window.clearTimeout(startTimeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
      if (hideCursorTimeoutId !== undefined) window.clearTimeout(hideCursorTimeoutId);
    };
  }, [prefersReducedMotion]);

  const shownName = prefersReducedMotion ? NAME_TEXT : NAME_TEXT.slice(0, typedCount);

  return (
    <section className="relative min-h-[82vh] sm:min-h-[85vh] flex flex-col justify-center items-start pt-16 sm:pt-20 pb-8">
      {/* Subtle ambient emerald glow contained so it never overflows on mobile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 inset-y-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-1/4 -left-16 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-emerald-500/[0.07] blur-3xl" />
      </div>

      <div className="w-full">
        {/* Step 1: Kicker appears cleanly first */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          className="text-emerald-400 font-mono text-xs sm:text-sm mb-4 tracking-wider uppercase"
        >
          Hi, my name is
        </motion.p>

        {/* Step 2: Name typed out with zero layout shift (invisible spacer reserves exact lines on mobile & desktop) */}
        <h1 className="relative text-4xl sm:text-5xl md:text-7xl font-bold text-gray-100 tracking-tight leading-[1.08] mb-3 sm:mb-4">
          <span className="sr-only">{NAME_TEXT}</span>
          <span aria-hidden="true" className="invisible select-none">
            {NAME_TEXT}
          </span>
          <span aria-hidden="true" className="absolute inset-0">
            {shownName}
            {!prefersReducedMotion && cursorPhase === "typing" && (
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [1, 1, 0, 1] }}
                transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                className="inline-block w-[3px] h-[0.82em] bg-emerald-400 ml-1 align-baseline translate-y-[0.06em] rounded-xs"
              />
            )}
          </span>
        </h1>

        {/* Step 3: Tagline rises from bottom mask after name finishes typing */}
        <div className="overflow-hidden pb-2 mb-4 sm:mb-6">
          <motion.p
            initial={prefersReducedMotion ? false : { y: "100%", opacity: 0.001 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.65, delay: 1.45, ease: EASE_OUT_EXPO }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-gray-400 tracking-tight leading-[1.08]"
          >
            I craft{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-200 bg-clip-text text-transparent">
              pixel-perfect
            </span>{" "}
            web experiences.
          </motion.p>
        </div>

        {/* Step 4: Bio paragraph rises cleanly after tagline */}
        <div className="overflow-hidden mb-8 sm:mb-10">
          <motion.p
            initial={prefersReducedMotion ? false : { y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.85, ease: EASE_OUT_EXPO }}
            className="max-w-2xl text-base sm:text-lg text-gray-400 leading-relaxed"
          >
            I&apos;m a Senior Frontend &amp; Design Engineer with 13+ years of remote experience across product and service companies of all sizes.
            Specializing in React, Next.js, and Design Systems, I combine UI craftsmanship with AI-augmented workflows to accelerate engineering velocity and deliver flawless user interfaces.
            I thrive in fast-paced environments where I can take extreme ownership and just get things done, from early Figma explorations to polished production code.
          </motion.p>
        </div>

        {/* Step 5: Actions & social links rise last */}
        <motion.div
          initial={prefersReducedMotion ? false : { y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 2.15, ease: EASE_OUT_EXPO }}
          className="flex flex-wrap items-center gap-4 md:gap-6"
        >
          <a
            href="mailto:reneepaternesi@gmail.com"
            className="group flex items-center gap-2 px-5 sm:px-6 py-3 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-white transition-colors"
          >
            Get in touch
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="/cv/Renee_Paternesi_Resume_Enterprise.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white font-medium rounded-lg transition-colors"
          >
            Resume
          </a>
          <div className="flex items-center gap-4 ml-1">
            <a
              href="https://github.com/reneepaternesi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="p-2 -m-2 text-gray-400 hover:text-white transition-colors"
            >
              <GithubIcon />
            </a>
            <a
              href="https://linkedin.com/in/reneepaternesi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="p-2 -m-2 text-gray-400 hover:text-white transition-colors"
            >
              <LinkedinIcon />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
