import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SWITCH_INTERVAL = 2800;

const GREETINGS = [
  { text: "Hello, I'm", lang: "en", font: "'Space Grotesk', sans-serif" },
  { text: "வணக்கம், நான்", lang: "ta", font: "'Noto Sans Tamil', sans-serif" },
  { text: "ආයුබෝවන්, මම", lang: "si", font: "'Noto Sans Sinhala', sans-serif" },
  { text: "مرحباً، أنا", lang: "ar", font: "'Noto Sans Arabic', sans-serif", rtl: true },
  { text: "你好，我是", lang: "zh", font: "'Noto Sans SC', sans-serif" },
  { text: "こんにちは、私は", lang: "ja", font: "'Noto Sans JP', sans-serif" },
  { text: "नमस्ते, मैं हूँ", lang: "hi", font: "'Noto Sans Devanagari', sans-serif" },
  { text: "Bonjour, je suis", lang: "fr", font: "'Space Grotesk', sans-serif" },
  { text: "Hallo, ich bin", lang: "de", font: "'Space Grotesk', sans-serif" },
];

const STATS = [
  { val: "5+", label: "AI Projects" },
  { val: "10+", label: "Automations" },
  { val: "8+", label: "Web Apps" },
];

function GreetingCycler() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % GREETINGS.length);
    }, SWITCH_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  const current = GREETINGS[index];

  return (
    <div style={{ height: "1.4em", overflow: "hidden", position: "relative" }}>
      <AnimatePresence mode="wait">
        <motion.p
          key={current.lang}
          initial={{ opacity: 0, filter: "blur(8px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="text-xs sm:text-base font-semibold"
          dir={current.rtl ? "rtl" : "ltr"}
          style={{
            color: "#00FF88",
            letterSpacing: current.rtl ? "0em" : "0.08em",
            margin: 0,
            fontFamily: current.font,
            textAlign: current.rtl ? "right" : "left",
          }}
        >
          {current.text}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export default function Hero() {
  const containerVariants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.08, delayChildren: 0.4 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden flex flex-col justify-between"
      style={{
        backgroundColor: "#050806",
        minHeight: "100vh",
        paddingTop: "76px",
      }}
    >
      <motion.h1
        initial={{ opacity: 0, scaleY: 1.1 }}
        animate={{ opacity: 0.16, scaleY: 1.35 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute top-[25%] sm:top-[8%] left-0 right-0 flex items-start justify-center select-none pointer-events-none whitespace-nowrap z-0"        style={{
          fontFamily: "'Anton', sans-serif",
          fontSize: "clamp(4.5rem, 18vw, 20rem)",
          letterSpacing: "0.02em",
          color: "#00FF88",
          transformOrigin: "top center",
        }}
      >
        HITHURSAN
      </motion.h1>

        <div className="relative z-20 hidden sm:flex justify-between items-start px-4 sm:px-10 md:px-16 pt-3 sm:pt-4">
        <div className="flex flex-col gap-0.5">
          <span
            className="text-[10px] sm:text-xs font-semibold tracking-[0.14em]"
            style={{ color: "#00FF88", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            AI & AUTOMATION
          </span>
          <span
            className="text-[10px] sm:text-xs font-semibold tracking-[0.14em]"
            style={{ color: "#D7DCE3", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            DEVELOPER
          </span>
        </div>
           <span
          className="text-[9px] sm:text-xs font-semibold tracking-[0.08em] bg-[rgba(5,8,6,0.6)] px-2.5 py-1 backdrop-blur-sm"
          style={{ color: "#00FF88", fontFamily: "'Space Grotesk', sans-serif" }}
        >
          OPEN TO INTERNSHIPS & FREELANCE
        </span>
      </div>

      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative pointer-events-auto h-[62%] sm:h-[75%] md:h-[80%]"
        >
          <img
            src="/profile.png"
            alt="Hithursan"
            className="h-full w-auto object-contain"
            style={{ background: "transparent" }}
          />

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, transparent 0%, transparent 45%, rgba(5,8,6,0.6) 70%, rgba(5,8,6,0.95) 90%, #050806 100%)",
            }}
          />
          <div
            className="block sm:hidden absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(5,8,6,0.9) 0%, rgba(5,8,6,0.4) 35%, transparent 60%)",
            }}
          />
        </motion.div>
      </div>

      <div className="relative z-20 px-4 sm:px-10 md:px-16 pb-6 sm:pb-10 mt-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="max-w-lg"
          >
            <motion.div variants={itemVariants}>
              <GreetingCycler />
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="text-4xl sm:text-7xl md:text-8xl font-extrabold leading-[0.9] tracking-tight mt-1"
              style={{
                color: "#EAF6EF",
                fontFamily: "'Anton', sans-serif",
                letterSpacing: "0.02em",
              }}
            >
              HITHURSAN
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="mt-1.5 text-sm sm:text-base font-semibold"
              style={{ color: "#00FF88", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              AI & Automation Developer
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-2 text-xs sm:text-sm leading-relaxed"
              style={{ color: "#D7DCE3", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              I build AI-powered web apps and automate workflows with n8n.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-[11px] sm:text-xs mt-0.5"
              style={{ color: "#A7C0B2", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              BICT undergraduate at Uva Wellassa University, aspiring Data Scientist.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="hidden sm:flex items-center gap-2.5 mt-4 sm:mt-5"
            >
              <motion.a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full text-xs sm:text-sm font-semibold transition-transform"
                style={{
                  backgroundColor: "#00FF88",
                  color: "#050806",
                  fontFamily: "'Space Grotesk', sans-serif",
                  height: "40px",
                  padding: "0 18px",
                }}
                whileHover={{ y: -2, boxShadow: "0 0 16px rgba(0,255,136,0.25)" }}
                whileTap={{ scale: 0.98 }}
              >
                View Projects
              </motion.a>
              <motion.a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full text-xs sm:text-sm font-semibold border transition-transform"
                style={{
                  color: "#EAF6EF",
                  borderColor: "#1E2A23",
                  backgroundColor: "rgba(5,8,6,0.6)",
                  fontFamily: "'Space Grotesk', sans-serif",
                  height: "40px",
                  padding: "0 18px",
                }}
                whileHover={{ y: -2, borderColor: "#00FF88" }}
                whileTap={{ scale: 0.98 }}
              >
                Contact Me
              </motion.a>

              <motion.a
                href="/resume.pdf"
                download="Hithursan_Navaretnarasa_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full text-xs sm:text-sm font-semibold transition-transform"
                style={{
                  color: "#00FF88",
                  backgroundColor: "rgba(0,255,136,0.05)",
                  fontFamily: "'Space Grotesk', sans-serif",
                  height: "40px",
                  padding: "0 18px",
                  border: "1px solid rgba(0,255,136,0.4)",
                }}
                whileHover={{
                  y: -2,
                  boxShadow: "0 0 16px rgba(0,255,136,0.2)",
                  backgroundColor: "rgba(0,255,136,0.12)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                Explore CV ↗
              </motion.a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="hidden sm:grid grid-cols-3 gap-2 mt-4 md:hidden"
            >
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl px-2 py-2 text-center border"
                  style={{
                    backgroundColor: "rgba(10, 16, 12, 0.75)",
                    borderColor: "#1E2A23",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <div
                    className="text-base font-bold"
                    style={{ color: "#00FF88", fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {s.val}
                  </div>
                  <div
                    className="text-[10px] text-[#A7C0B2] truncate"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-4 mt-4">
              <a
                href="https://github.com/hithursan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{ color: "#D7DCE3" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-1.72 6-6 0-1.5-.3-2.5-.8-3.5.3-1 .3-2.5-.2-3.5 0 0-1.5-.2-4.5 1.5-1.5-.5-3-.7-4.5-.7s-3 .2-4.5.7c-3-1.7-4.5-1.5-4.5-1.5-.5 1-.5 2.5-.2 3.5-.5 1-.8 2-.8 3.5 0 4.28 3 6 6 6-.4.5-.8 1.3-1 3.5v4" />
                  <circle cx="9" cy="20" r="1" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/hithurshan/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{ color: "#D7DCE3" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="mailto:htr.hithursan@gmail.com"
                aria-label="Email"
                style={{ color: "#D7DCE3" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="6" width="20" height="12" rx="2" />
                  <path d="M2 9l10 6 10-6" />
                </svg>
              </a>
            </motion.div>
          </motion.div>

          <div className="hidden md:flex flex-col gap-3 shrink-0">
            {STATS.map((item) => (
              <a
                key={item.label}
                href="#projects"
                className="group flex items-center gap-3 rounded-2xl px-5 py-3 transition-all hover:border-[#00FF88] hover:bg-[#00FF8808]"
                style={{
                  backgroundColor: "rgba(5,8,6,0.75)",
                  border: "1px solid #1E2A23",
                  backdropFilter: "blur(8px)",
                }}
              >
                <span
                  className="text-2xl font-bold"
                  style={{ color: "#00FF88", fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {item.val}
                </span>
                <span
                  className="text-xs font-medium tracking-wide"
                  style={{ color: "#D7DCE3", fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {item.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
