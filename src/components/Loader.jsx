import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FINAL_WORD = "HITHURSAN".split("").map((char, id) => ({ id, char }));

const STAGES = [
  [0, 2, 5],
  [0, 1, 2, 5],
  [0, 1, 2, 3, 5],
  [0, 1, 2, 3, 4, 5],
  [0, 1, 2, 3, 4, 5, 6],
  [0, 1, 2, 3, 4, 5, 6, 7],
  [0, 1, 2, 3, 4, 5, 6, 7, 8],
];

function getStageIndex(progress) {
  if (progress < 15) return 0;
  if (progress < 30) return 1;
  if (progress < 45) return 2;
  if (progress < 60) return 3;
  if (progress < 75) return 4;
  if (progress < 90) return 5;
  return 6;
}

function DigitSlot({ digit }) {
  return (
    <span className="relative inline-block overflow-hidden h-[1em] w-[0.65em]">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={digit}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -30, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="absolute left-0 top-0"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const totalDuration = 5000;
    const steps = 100;
    const stepTime = totalDuration / steps;
    let current = 0;

    const interval = setInterval(() => {
      current += 1;
      setProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => setIsDone(true), 300);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, []);

  const stageIdx = getStageIndex(progress);
  const visibleIds = STAGES[stageIdx];
  const visibleLetters = FINAL_WORD.filter((l) => visibleIds.includes(l.id));

  const numStr = progress < 100 ? String(progress).padStart(2, "0") : "100";

  return (
    <AnimatePresence onExitComplete={() => onDone && onDone()}>
      {!isDone && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: "#050806" }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Mobile-only: font size + letter gap fix, hide countdown. */}
          {/* Layout properties illa — adhunaala framer motion animation break aagadhu */}
          <style>{`
            @media (max-width: 767px) {
              .ld-word {
                font-size: 13vw !important;
                letter-spacing: 0.02em !important;
              }
              .ld-count {
                display: none !important;
              }
            }
          `}</style>

          <motion.div
            layout
            className="ld-word flex items-center justify-center"
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(5.0rem, 24vw, 15rem)",
              letterSpacing: "0.08em",
              background:
                "linear-gradient(180deg, #F7FAFF 0%, #D7DCE3 50%, #AEB6C2 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            <AnimatePresence mode="popLayout">
              {visibleLetters.map((letter) => (
                <motion.span
                  key={letter.id}
                  layout
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 25, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  style={{ display: "inline-block" }}
                >
                  {letter.char}
                </motion.span>
              ))}
            </AnimatePresence>
          </motion.div>

          <div
            className="ld-count absolute bottom-16 right-16 sm:bottom-2 sm:right-2 flex"
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(1.8rem, 8vw, 9rem)",
              letterSpacing: "0.03em",
              color: "#00FF88",
              textShadow: "0 0 12px rgba(0,255,136,0.20)",
            }}
          >
            {numStr.split("").map((digit, idx) => (
              <DigitSlot key={idx} digit={digit} />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}