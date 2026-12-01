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

  return (
    <motion.nav
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4"
      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
    >
      <div
        className="w-full flex items-center justify-between transition-all duration-200"
        style={{
          maxWidth: "1150px",
          height: "60px",
          padding: "0 20px",
          borderRadius: "9999px",
          backgroundColor: scrolled ? "rgba(5,8,6,0.92)" : "rgba(5,8,6,0.8)",
          backdropFilter: "blur(12px)",
          border: "1px solid #1E2A23",
          boxShadow: scrolled ? "0 10px 30px rgba(0,0,0,0.4)" : "none",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="text-sm font-semibold cursor-pointer"
          style={{ color: "#D7DCE3", letterSpacing: "0.02em" }}
          onClick={() => handleLinkClick("home")}
        >
          HTR
        </motion.div>

        <motion.div
          variants={navContainerVariants}
          initial="hidden"
          animate="show"
          className="hidden md:flex items-center"
          style={{ gap: "4px" }}
        >
          {NAV_LINKS.map((link) => (
            <motion.button
              key={link.id}
              variants={navItemVariants}
              onClick={() => handleLinkClick(link.id)}
              className="relative px-3.5 py-1.5 rounded-full text-xs lg:text-sm transition-colors duration-150 cursor-pointer"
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

        <motion.a
  href="/resume.pdf"
  download="Hithursan_Navaretnarasa_CV.pdf"
  target="_blank"
  rel="noopener noreferrer"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="hidden md:inline-flex px-6 py-3 rounded-xl border border-[#00FF88]/40 bg-[#00FF88]/5 hover:bg-[#00FF88]/15 text-[#00FF88] font-mono text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,255,136,0.1)] hover:shadow-[0_0_20px_rgba(0,255,136,0.25)]"
>
  Explore CV ↗
</motion.a>

        <button
          className="md:hidden flex flex-col items-center justify-center gap-1.5 w-10 h-10 cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-5 h-0.5 rounded"
            style={{ backgroundColor: "#D7DCE3" }}
          />
          <motion.span
            animate={{ opacity: mobileOpen ? 0 : 1 }}
            className="block w-5 h-0.5 rounded"
            style={{ backgroundColor: "#D7DCE3" }}
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-5 h-0.5 rounded"
            style={{ backgroundColor: "#D7DCE3" }}
          />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="absolute top-20 left-4 right-4 md:hidden overflow-hidden rounded-3xl"
            style={{
              backgroundColor: "rgba(5,8,6,0.96)",
              backdropFilter: "blur(14px)",
              border: "1px solid #1E2A23",
              boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
            }}
          >
            <div className="flex flex-col p-4 gap-1.5">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-left px-4 h-11 rounded-xl text-sm flex items-center justify-between cursor-pointer"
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
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00FF88]" />
                  )}
                </button>
              ))}
              <a
                href="/resume.pdf"
                download
                className="w-full text-center rounded-xl text-sm flex items-center justify-center mt-2 font-semibold"
                style={{
                  backgroundColor: "#00FF88",
                  color: "#050806",
                  height: "44px",
                }}
              >
                Explore CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}