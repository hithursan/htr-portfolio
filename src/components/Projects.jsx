import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

import feedbackTrackerImg from "../assets/projects/feedback-tracker.png";
import cryptoNewsImg from "../assets/projects/crypto-news.png";
import cosmicLoveImg from "../assets/projects/cosmic-love.png";
import velvetVogueImg from "../assets/projects/velvet-vogue.png";
import brainForgeImg from "../assets/projects/brainforge.png";
import codePathImg from "../assets/projects/codepath.png";

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

const PROJECTS = [
  {
    title: "Customer Feedback Tracker (n8n Workflow)",
    description:
      "End-to-end n8n workflow: captures customer feedback, classifies sentiment with Gemini, logs to Google Sheets, and sends automated personalised Gmail replies — replaces manual triage.",
    tags: ["n8n", "Google Gemini", "Google Sheets", "Gmail", "LangChain"],
    liveUrl: null,
    actionLabel: "View workflow ↗",
    image: feedbackTrackerImg,
    bullets: [
      "Captures real-time submissions from Google Forms webhook trigger",
      "Performs zero-shot sentiment classification with Google Gemini",
      "Automated triage & categorization into dedicated Google Sheets",
      "Dispatches context-aware personalised thank-you or apology emails",
    ],
  },
  {
    title: "Crypto News Summarizer (n8n + Groq)",
    description:
      "Automated intelligence pipeline: aggregates multi-source crypto news, filters top stories with Groq LPU, and delivers instant concise briefings to Telegram — eliminates manual news checking.",
    tags: ["n8n", "Groq", "LangChain Agent", "GNews", "Telegram"],
    liveUrl: null,
    actionLabel: "View workflow ↗",
    image: cryptoNewsImg,
    bullets: [
      "Scheduled daily automated trigger & webhook execution",
      "Multi-source news aggregation and deduplication via API",
      "Sub-second AI summarisation with Groq LPU inference",
      "Formatted markdown Telegram channel dispatch",
    ],
  },
  {
    title: "Cosmic Love — 3D Birthday Experience",
    description:
      "Cinematic 3D web experience with Three.js & GSAP timelines, particle systems, and scroll-driven camera choreography for interactive storytelling.",
    tags: ["Three.js", "GSAP", "Vite", "WebGL"],
    liveUrl: "https://birthday-gift-sepia-mu.vercel.app/",
    actionLabel: "View live ↗",
    image: cosmicLoveImg,
  },
  {
    title: "Velvet Vogue",
    description:
      "Modern luxury fashion e-commerce storefront with dark/light mode, product filtering, shopping cart, and fluid cursor micro-interactions.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive UI"],
    liveUrl: "https://hithursan.github.io/velvet-vogue/",
    actionLabel: "View live ↗",
    image: velvetVogueImg,
  },
  {
    title: "BrainForge",
    description:
      "Adaptive Java desktop assessment platform with real-time timers, performance analytics, dynamic leaderboards, and an administrative question manager.",
    tags: ["Java", "DSA", "CSV", "OOP", "Multithreading"],
    liveUrl: "https://github.com/hithursan/BrainForge",
    actionLabel: "View on GitHub ↗",
    image: brainForgeImg,
    bullets: [
      "Adaptive quiz engine with difficulty scaling and countdown timer",
      "Dynamic leaderboards & award mechanics stored in CSV datasets",
      "Admin panel for question bank management and student analytics",
      "Custom implementations of Core Data Structures & OOP principles",
    ],
  },
  {
    title: "CodePath",
    description:
      "Interactive developer roadmap explorer featuring 12+ tech tracks and 25+ language guides, with local theme persistence and scroll-spy navigation.",
    tags: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    liveUrl: null,
    actionLabel: "View preview ↗",
    image: codePathImg,
    bullets: [
      "12 developer tracks & 25+ language roadmaps",
      "LocalStorage-backed light/dark theme toggle",
      "Zero-dependency responsive UI architecture",
      "IntersectionObserver-driven scroll-spy navigation",
    ],
  },
];

const PREVIEW_W = 420;
const PREVIEW_H = 260;
const PAD = 16;

function ProjectRow({ project, index, isLast, onOpenModal, isTouchDevice, reducedMotion }) {
  const rowRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 300, damping: 30, mass: 0.5 });

  const handlePointerMove = (e) => {
    if (isTouchDevice || !rowRef.current) return;
    const rect = rowRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    const w = Math.min(PREVIEW_W, rect.width - PAD * 2);
    const h = PREVIEW_H;

    const targetX = clamp(relX - w / 2, PAD, Math.max(PAD, rect.width - w - PAD));
    const targetY = clamp(relY - h / 2, PAD, Math.max(PAD, rect.height - h - PAD));

    x.set(targetX);
    y.set(targetY);
  };

  const handleEnter = () => {
    if (isTouchDevice) return;
    setHovered(true);
  };

  const handleLeave = () => setHovered(false);

  const handleFocus = () => {
    if (!rowRef.current || isTouchDevice) return;
    const rect = rowRef.current.getBoundingClientRect();
    const w = Math.min(PREVIEW_W, rect.width - PAD * 2);
    x.set(Math.max(PAD, rect.width - w - PAD));
    y.set(Math.max(PAD, rect.height / 2 - PREVIEW_H / 2));
    setHovered(true);
  };

  const handleRowClick = () => {
    if (project.liveUrl) {
      window.open(project.liveUrl, "_blank", "noopener,noreferrer");
    } else {
      onOpenModal(project);
    }
  };

  return (
    <div
      ref={rowRef}
      tabIndex={0}
      role="button"
      aria-label={`${project.title}`}
      onPointerMove={handlePointerMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleFocus}
      onBlur={handleLeave}
      onClick={handleRowClick}
      className="group relative grid grid-cols-[32px_1fr] sm:grid-cols-[60px_1fr_auto] items-center gap-3 sm:gap-8 py-7 sm:py-9 px-2 sm:px-4 cursor-pointer outline-none transition-colors duration-200 hover:bg-[rgba(255,255,255,0.03)]"
      style={{
        borderBottom: isLast ? "none" : "1px solid #1E2A23",
      }}
    >
      <div className="relative z-10">
        <span
          className="text-sm sm:text-base font-mono font-medium"
          style={{ color: "#00FF88", fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="relative z-10 min-w-0">
        <h3
          className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 transition-colors duration-200"
          style={{
            color: "#EAF6EF",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          <span className="group-hover:text-[#00FF88] transition-colors duration-200">
            {project.title}
          </span>
        </h3>
        <p
          className="text-sm sm:text-base leading-relaxed mb-3 max-w-xl"
          style={{ color: "#A7C0B2" }}
        >
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full"
              style={{
                backgroundColor: "rgba(0,255,136,0.05)",
                border: "1px solid #1E2A23",
                color: "#EAF6EF",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 col-span-2 sm:col-span-1 mt-3 sm:mt-0 sm:justify-self-end">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-sm font-semibold whitespace-nowrap inline-flex items-center gap-1 hover:underline"
            style={{ color: "#00FF88", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {project.actionLabel}
          </a>
        ) : (
          <span
            className="text-sm font-semibold whitespace-nowrap inline-flex items-center gap-1 group-hover:text-[#00FF88]"
            style={{ color: "#00FF88", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {project.actionLabel}
          </span>
        )}
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: reducedMotion ? 0.2 : 0.25, ease: "easeOut" }}
            className="hidden md:block absolute top-0 left-0 z-30 overflow-hidden rounded-2xl pointer-events-none"
            style={{
              width: PREVIEW_W,
              height: PREVIEW_H,
              x: reducedMotion ? PAD : springX,
              y: reducedMotion ? PAD : springY,
              border: "1px solid #1E2A23",
              backgroundColor: "rgba(5,8,6,0.5)",
              backdropFilter: "blur(8px)",
              boxShadow: "0 25px 80px rgba(0,0,0,0.65)",
            }}
          >
            {project.image && !imgError ? (
              <img
                src={project.image}
                alt={`${project.title} preview`}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center p-4 text-center"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(0,255,136,0.18), rgba(5,8,6,0.95))",
                }}
              >
                <span style={{ color: "#EAF6EF", fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>
                  {project.title}
                </span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      style={{ backgroundColor: "rgba(5,8,6,0.85)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl"
        style={{
          backgroundColor: "rgba(5,8,6,0.98)",
          border: "1px solid #1E2A23",
          boxShadow: "0 25px 80px rgba(0,0,0,0.7)",
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close preview"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
          style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "#EAF6EF" }}
        >
          ✕
        </button>

        <div className="w-full aspect-video overflow-hidden rounded-t-3xl">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#050806]">
              <span style={{ color: "#EAF6EF", fontWeight: 700 }}>{project.title}</span>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          <h3 className="text-2xl sm:text-3xl font-bold mb-3" style={{ color: "#EAF6EF" }}>
            {project.title}
          </h3>
          <p className="text-sm sm:text-base leading-relaxed mb-5" style={{ color: "#A7C0B2" }}>
            {project.description}
          </p>

          {project.bullets && (
            <ul className="mb-6 space-y-2.5">
              {project.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: "#EAF6EF" }}>
                  <span style={{ color: "#00FF88" }} className="mt-1 shrink-0">
                    ●
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full"
                style={{
                  backgroundColor: "rgba(0,255,136,0.06)",
                  border: "1px solid #1E2A23",
                  color: "#EAF6EF",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              style={{ backgroundColor: "#00FF88", color: "#050806" }}
            >
              {project.actionLabel}
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [modalProject, setModalProject] = useState(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setIsTouchDevice(window.matchMedia("(hover: none)").matches);
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setModalProject(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <section
      id="projects"
      className="relative w-full"
      style={{ backgroundColor: "#050806" }}
    >
      <div
        className="mx-auto"
        style={{
          maxWidth: "1200px",
          paddingTop: "clamp(80px, 10vw, 120px)",
          paddingBottom: "clamp(80px, 10vw, 120px)",
          paddingLeft: "24px",
          paddingRight: "24px",
        }}
      >

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4"
          style={{ color: "#EAF6EF", fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Featured projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-base sm:text-lg max-w-xl mb-14"
          style={{ color: "#A7C0B2" }}
        >
          AI-powered web applications, autonomous workflow automations with n8n, and scalable frontend systems.
        </motion.p>

        <div style={{ borderTop: "1px solid #1E2A23" }}>
          {PROJECTS.map((project, index) => (
            <ProjectRow
              key={project.title}
              project={project}
              index={index}
              isLast={index === PROJECTS.length - 1}
              onOpenModal={setModalProject}
              isTouchDevice={isTouchDevice}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {modalProject && (
          <ProjectModal
            project={modalProject}
            onClose={() => setModalProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}