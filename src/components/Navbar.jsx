import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const navContainerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};

const navItemVariants = {
  hidden: { opacity: 0, y: -6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      const sectionIds = ["home", "about", "experience", "projects", "skills", "contact"];
      const scrollPosition = window.scrollY + 220;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveLink(sectionIds[i]);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (id) => {
    setActiveLink(id);
    setMobileOpen(false);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  /* ============================================================
     DESKTOP (md+): small centered capsule with nav links only
     ============================================================ */
  return (
    <motion.nav
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4"
      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
    >
      {/* Desktop capsule pill — links only, small */}
      <motion.div
        variants={navContainerVariants}
        initial="hidden"
        animate="show"
        className="hidden md:flex items-center rounded-full px-1.5 py-1.5"
        style={{
          backgroundColor: scrolled ? "rgba(5,8,6,0.92)" : "rgba(5,8,6,0.8)",
          backdropFilter: "blur(12px)",
          border: "1px solid #1E2A23",
          boxShadow: scrolled ? "0 10px 30px rgba(0,0,0,0.4)" : "none",
          gap: "2px",
          transition: "all 0.2s",
        }}
      >
        {NAV_LINKS.map((link) => (
          <motion.button
            key={link.id}
            variants={navItemVariants}
            onClick={() => handleLinkClick(link.id)}
            className="relative px-3.5 py-1.5 rounded-full text-xs lg:text-[13px] transition-colors duration-150 cursor-pointer"
            style={{
              fontWeight: activeLink === link.id ? 600 : 500,
              letterSpacing: "0.02em",
              color: activeLink === link.id ? "#EAF6EF" : "#A7C0B2",
            }}
          >
            {activeLink === link.id && (
              <motion.div
                layoutId="activePill"
                className="absolute inset-0 rounded-full"
                style={{
                  backgroundColor: "rgba(0, 255, 136, 0.08)",
                  border: "1px solid rgba(0, 255, 136, 0.4)",
                }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
            <span className="relative z-10">{link.label}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* ============================================================
         MOBILE (<md): top bar with HTR + hamburger icon
         ============================================================ */}
      <div
        className="flex md:hidden w-full items-center justify-between rounded-full px-5"
        style={{
          backgroundColor: scrolled ? "rgba(5,8,6,0.92)" : "rgba(5,8,6,0.8)",
          backdropFilter: "blur(12px)",
          border: "1px solid #1E2A23",
          height: "52px",
          boxShadow: scrolled ? "0 10px 30px rgba(0,0,0,0.4)" : "none",
          transition: "all 0.2s",
        }}
      >
        <span
          className="text-sm font-semibold cursor-pointer"
          style={{ color: "#D7DCE3", letterSpacing: "0.02em" }}
          onClick={() => handleLinkClick("home")}
        >
          HTR
        </span>

        <button
          className="flex flex-col items-center justify-center gap-1.5 w-10 h-10 cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.25 }}
            className="block w-5 h-0.5 rounded"
            style={{ backgroundColor: "#D7DCE3" }}
          />
          <motion.span
            animate={{ opacity: mobileOpen ? 0 : 1 }}
            transition={{ duration: 0.15 }}
            className="block w-5 h-0.5 rounded"
            style={{ backgroundColor: "#D7DCE3" }}
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.25 }}
            className="block w-5 h-0.5 rounded"
            style={{ backgroundColor: "#D7DCE3" }}
          />
        </button>
      </div>

      {/* ============================================================
         MOBILE: left side drawer (valakkam poola slide in)
         ============================================================ */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Dark backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 md:hidden"
              style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Left slide-in drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 left-0 bottom-0 z-50 md:hidden flex flex-col"
              style={{
                width: "280px",
                backgroundColor: "rgba(5,8,6,0.98)",
                backdropFilter: "blur(16px)",
                borderRight: "1px solid #1E2A23",
                boxShadow: "20px 0 50px rgba(0,0,0,0.6)",
                overflowY: "auto",
              }}
            >
              {/* Drawer header */}
              <div
                className="flex items-center justify-between px-5 py-5 flex-shrink-0"
                style={{ borderBottom: "1px solid #1E2A23" }}
              >
                <span
                  className="text-lg font-semibold"
                  style={{ color: "#D7DCE3", letterSpacing: "0.02em" }}
                >
                  HTR
                </span>
                <button
                  className="w-8 h-8 flex items-center justify-center cursor-pointer rounded-full"
                  style={{ backgroundColor: "rgba(0,255,136,0.08)" }}
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M2 2L14 14M2 14L14 2"
                      stroke="#D7DCE3"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              {/* Nav links with stagger animation */}
              <div className="flex flex-col px-4 py-4 gap-1 flex-1">
                {NAV_LINKS.map((link, idx) => (
                  <motion.button
                    key={link.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.1 + idx * 0.05,
                      duration: 0.25,
                      ease: "easeOut",
                    }}
                    onClick={() => handleLinkClick(link.id)}
                    className="text-left px-4 h-12 rounded-xl text-sm flex items-center justify-between cursor-pointer"
                    style={{
                      fontWeight: activeLink === link.id ? 600 : 500,
                      color: activeLink === link.id ? "#00FF88" : "#D7DCE3",
                      backgroundColor:
                        activeLink === link.id
                          ? "rgba(0, 255, 136, 0.08)"
                          : "transparent",
                      border:
                        activeLink === link.id
                          ? "1px solid rgba(0, 255, 136, 0.3)"
                          : "1px solid transparent",
                    }}
                  >
                    <span>{link.label}</span>
                    {activeLink === link.id && (
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: "#00FF88" }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Explore CV button at bottom */}
              <div
                className="px-4 pb-6 pt-2 flex-shrink-0"
                style={{ borderTop: "1px solid #1E2A23" }}
              >
                <a
                  href="/resume.pdf"
                  download="Hithursan_Navaretnarasa_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center rounded-xl text-sm flex items-center justify-center font-semibold cursor-pointer"
                  style={{
                    backgroundColor: "#00FF88",
                    color: "#050806",
                    height: "48px",
                  }}
                >
                  Explore CV ↗
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}